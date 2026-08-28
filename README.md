# 🎂 عيد ميلاد سعيد - 15th Birthday Magical Web Experience

A highly polished, purely interactive, mobile-first web experience created for a 15th birthday. This project uses code as art—fluid gradients, particles, and math-driven animations—to create an ethereal and magical journey without needing personal photos.

## ✨ Features

1. **The Awakening**: A starry entrance screen.
2. **The Ethereal Countdown**: A live countdown to the birthday.
3. **The "15" Touchstone**: An interactive, glowing number 15 that reveals random compliments upon touch.
4. **The Constellation of Words**: An interactive starry sky where tapping a star reveals a birthday wish.
5. **The Digital Artifact**: A custom SVG gift box that explodes with confetti when tapped.
6. **The Hidden Encore**: A secret glowing pulse that reveals a final emotional message.
7. **Audio integration**: A floating, glassmorphism-styled music player.

## 🛠 Tech Stack
- React 19
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Canvas Confetti

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Running Locally
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

## 🎨 How to Personalize (No Coding Experience Required!)

All the text, colors, and dates are centralized in a single configuration file.

**Open `src/data/magicData.ts`** to edit the content:

- **Birthday Date**: Change `targetDate: '2026-09-01T00:00:00'` to the actual date and time.
- **Text & Prompt**: Edit `awakening.prompt` to change the entrance text.
- **Compliments (15 Touchstone)**: Edit the array of strings in `touchstone.compliments`. You can add more or exactly 15.
- **Wishes (Constellation)**: Edit the array in `constellation.wishes`. The stars will automatically map to the number of wishes you add!
- **Gift Message**: Edit `gift.message` for the text revealed after opening the gift.
- **Final Message**: Edit `encore.message` for the hidden final screen. Use `\n` to create new lines.
- **Music**: Place an MP3 file in the `public/music/` folder and update the path in `magicData.music.url`. If no file exists, the player will fail gracefully without crashing the site.

## 📱 Mobile First

This project is strictly designed for smartphones. It utilizes:
- Disable body scrolling (`overflow: hidden`)
- Full viewport height sizing
- Large touch targets
- Framer Motion drag gestures (swipe up/down to navigate chapters)

Enjoy the magic! ✨
