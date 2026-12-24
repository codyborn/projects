import { blogCities, cities, type City } from '../data';
import { legacyUrl } from '../config';
import { parseMarkdown } from './markdown';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

/** Resolves image paths in posts the same way the 2D site's page would. */
function resolvePostAsset(src: string): string {
  if (/^(https?:|data:|\/)/.test(src)) return src;
  return legacyUrl(src);
}

/** The 2D site's blog overlay: share links, prev/next, deep links and keyboard nav. */
export class BlogReader {
  private current: City | null = null;
  private readonly overlay = $('blog-overlay');
  onOpenChange: (open: boolean) => void = () => {};

  constructor() {
    $('share-button').addEventListener('click', () => this.copyLink());
    $('close-button').addEventListener('click', () => this.close());
    $('prev-button').addEventListener('click', () => this.navigate(-1));
    $('next-button').addEventListener('click', () => this.navigate(1));
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.close();
    });
    document.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      if (e.key === 'Escape') this.close();
      else if (e.key === 'ArrowLeft') this.navigate(-1);
      else if (e.key === 'ArrowRight') this.navigate(1);
    });
    window.addEventListener('popstate', () => this.syncWithUrl());
  }

  get isOpen(): boolean {
    return this.overlay.classList.contains('active');
  }

  /**
   * Takes over a post the page's inline script (index.html) opened from a deep
   * link before this bundle loaded, or opens it if that hasn't happened yet.
   */
  adopt() {
    const pre = window.__pre;
    const city = pre && this.isOpen ? cities.find((c) => c.blog === pre.blog) : undefined;
    if (pre) pre.handoff = true;
    if (city) {
      this.current = city;
      this.updateNav();
    } else this.syncWithUrl();
  }

  /** Honors `?city=Name` and `?blog=latest`, like the 2D site. */
  syncWithUrl() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('blog') === 'latest') {
      this.openLatest();
      return;
    }
    const name = params.get('city');
    const city = name ? cities.find((c) => c.blog && c.name.toLowerCase() === name.toLowerCase()) : undefined;
    if (city) {
      if (!this.isOpen || this.current !== city) this.open(city, false);
    } else if (this.isOpen) {
      this.close(false);
    }
  }

  openLatest() {
    const list = blogCities();
    if (list.length) this.open(list[list.length - 1]);
  }

  async open(city: City, pushHistory = true) {
    if (!city.blog) return;
    let markdown: string;
    try {
      const res = await fetch(legacyUrl(city.blog));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      markdown = await res.text();
    } catch (err) {
      console.error('Error loading blog post:', err);
      alert('Error loading blog post. Please try again.');
      return;
    }

    this.current = city;
    $('blog-title').textContent = city.blogTitle ?? city.name;
    const hero = $('blog-hero');
    // The 3D island's baked picture, named after the city's 2D image.
    const heroSrc = city.islandImg.replace('./images/', '/islands/').replace(/\.png$/, '.webp');
    hero.innerHTML = `<img src="${heroSrc}" alt="${city.name}">`;

    this.renderText(markdown);
    this.updateNav();
    this.overlay.classList.add('active');
    $('blog-content').scrollTop = 0;
    document.body.classList.add('reading');
    this.onOpenChange(true);

    if (pushHistory) {
      window.history.pushState({}, document.title, `${window.location.pathname}?city=${encodeURIComponent(city.name)}`);
    }
  }

  close(pushHistory = true) {
    this.overlay.classList.remove('active');
    $('blog-title').textContent = '';
    $('blog-text').innerHTML = '';
    $('blog-hero').innerHTML = '';
    this.current = null;
    document.body.classList.remove('reading');
    this.onOpenChange(false);
    if (pushHistory) window.history.pushState({}, document.title, window.location.pathname);
  }

  /** -1 = older post, 1 = newer post. */
  navigate(direction: -1 | 1) {
    const list = blogCities();
    const idx = this.current ? list.indexOf(this.current) : -1;
    const target = idx >= 0 ? list[idx + direction] : undefined;
    if (target) this.open(target);
  }

  private renderText(markdown: string) {
    const temp = document.createElement('div');
    temp.innerHTML = parseMarkdown(markdown, resolvePostAsset);
    let html = '';
    temp.querySelectorAll('p, h1, h2, h3, h4, h5, h6, div.image-container').forEach((el, i) => {
      if (!el.textContent?.trim() && !el.classList.contains('image-container')) return;
      const tag = el.tagName.toLowerCase();
      const cls = el.classList.contains('image-container') ? 'image-container paragraph-fade' : 'paragraph-fade';
      html += `<${tag} class="${cls}" style="animation-delay: ${i * 0.3}s;">${el.innerHTML}</${tag}>`;
    });
    $('blog-text').innerHTML = html;
  }

  private updateNav() {
    const list = blogCities();
    const idx = this.current ? list.indexOf(this.current) : -1;
    const prev = idx > 0 ? list[idx - 1] : null;
    const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
    const prevBtn = $('prev-button');
    const nextBtn = $('next-button');
    prevBtn.textContent = prev ? `${prev.blogTitle} →` : '';
    prevBtn.style.visibility = prev ? 'visible' : 'hidden';
    nextBtn.textContent = next ? `← ${next.blogTitle}` : '';
    nextBtn.style.visibility = next ? 'visible' : 'hidden';
  }

  private async copyLink() {
    if (!this.current) return;
    const url = `${window.location.origin}${window.location.pathname}?city=${encodeURIComponent(this.current.name)}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const btn = $('share-button');
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Share';
      btn.classList.remove('copied');
    }, 2000);
  }
}
