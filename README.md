# 🎂 Happy Birthday Babi — Website

A dark-red themed birthday website built with Next.js.

## How to run

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## How to customize

### 1. Add her photos
Place image files (jpg/png) in `/public/photos/` and update the `photos` array in `app/birthday/page.tsx`:

```ts
const photos = [
  { src: "/photos/photo1.jpg", caption: "My favourite smile 🌸", label: "Photo 1" },
  // ...
];
```

### 2. Add music
Place `.mp3` files in `/public/music/` and update the `playlist` array in `app/birthday/page.tsx`:

```ts
const playlist = [
  { title: "Our Song", artist: "Artist Name", src: "/music/our-song.mp3" },
  // ...
];
```

### 3. Edit the letter
Find the `letterContent` variable in `app/birthday/page.tsx` and write your own letter in Tagalog or English (or both!).

### 4. Change her name
Replace `"Babi"` with her actual name in both `app/page.tsx` and `app/birthday/page.tsx`.

## Structure

- `app/page.tsx` — Landing page (dark red, "Happy Birthday Babi", enter button)
- `app/birthday/page.tsx` — Main page (photos, music player, lumang papel letter)
- `app/globals.css` — Global styles and fonts
- `public/photos/` — Put her photos here
- `public/music/` — Put audio files here

## No database needed

This is a pure static frontend site — no MongoDB or backend required unless you want to add a guestbook feature later.
