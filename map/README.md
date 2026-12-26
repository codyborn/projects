# Citizen Earth: map content

The map itself is the 3D site in `../map3d`, served at cit.earth. This folder holds what it reads:

- `js/data.js`: the `cities` (trips) and `quotes` (message bottles). Built into the 3D site, so rebuild after a change.
- `posts/`: blog posts in markdown, fetched when opened.
- `images/`: pictures used by the posts and the gear page.
- `gear.html`: the "What's in my bag" page. Generated, so edit its source rather than the file.
- `index.html`: sends old links, including `?city=` and `?blog=`, to the 3D map.

## Adding a city

Append to the `cities` array in `js/data.js`:

```javascript
{
  name: 'City Name',
  dates: 'Jan 5th - Jan 13th',
  duration: '9 days',
  islandImg: './images/city.png',
  blog: './posts/city.md',        // Optional
  blogTitle: 'Blog Title',        // Optional
  size: 160                       // Optional island size
}
```

## Adding a post

Create a markdown file in `posts/` and point the city's `blog` at it. Supports `#` to `###` headers, `**bold**`, `*italic*` and `[links](url)`.
