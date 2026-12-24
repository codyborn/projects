/** The 2D site's markdown subset: headers, bold/italic, links and images. */
export function parseMarkdown(text: string, resolveUrl: (src: string) => string): string {
  const withImages = text.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/gm,
    (_m, alt: string, src: string) => `<div class="image-container"><img src="${resolveUrl(src)}" alt="${alt}"></div>`,
  );

  const out: string[] = [];
  for (const line of withImages.split('\n')) {
    if (line.trim() === '') {
      out.push('');
      continue;
    }
    if (line.includes('<div class="image-container">')) {
      out.push(line);
      continue;
    }
    let html = line
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/__(.*?)__/g, '<strong>$1</strong>')
      .replace(/_(.*?)_/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    if (!/^<(h[1-6]|div)/.test(html)) html = `<p>${html}</p>`;
    out.push(html);
  }
  return out.join('').replace(/<p><\/p>/g, '').replace(/<\/p><p>/g, '</p>\n<p>');
}
