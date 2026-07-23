# 📄 Resume Builder

A simple, live-preview resume builder built with **React** and **Tailwind CSS v4**. Fill in your details on the left, watch your resume update instantly on the right, and download it as a polished PDF with one click.

![Tech](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Tech](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Tech](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)

---

## ✨ Features

- **Live preview** — everything you type on the left instantly appears in the resume layout on the right.
- **Personal details** — name, contact info, occupation, about section, and profile photo upload.
- **Education & Experience** — add, edit, and remove entries with automatically formatted date ranges (e.g. `Jan 2022 - Jun 2024`).
- **Languages** — quickly tag the languages you speak.
- **One-click PDF export** — download the finished resume as a ready-to-send PDF, automatically fit to a single A4 page.

---

## 🖥️ Tech Stack

| Layer          | Tool                                    |
|----------------|------------------------------------------|
| UI Framework   | React (Hooks: `useState`, `useRef`)      |
| Styling        | Tailwind CSS v4                          |
| PDF Rendering  | [`html2canvas-pro`](https://www.npmjs.com/package/html2canvas-pro) |
| PDF Generation | [`jsPDF`](https://www.npmjs.com/package/jspdf) |
| Build Tool     | Vite                                     |

> **Why `html2canvas-pro` instead of `html2canvas`?**
> Tailwind CSS v4 outputs colors using the modern `oklch()` format. The original `html2canvas` package can't parse these values and throws an error during export. `html2canvas-pro` is a maintained fork that adds support for `oklch`, `lab`, `lch`, and `color-mix()`.

---

## 📁 Project Structure

```
src/
├── App.jsx                  # Main layout: form panel + live resume preview + PDF export
├── App.css                  # Tailwind entry point
├── header.jsx                # Top banner ("Resume builder")
├── DateFormatting.jsx        # Formats start/end dates into readable ranges
└── components/
    └── forms/
        ├── PersonalInfoForm.jsx
        ├── EducationForm.jsx
        ├── ExperienceForm.jsx
        └── LanguagesForm.jsx
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Install PDF export packages

```bash
npm install html2canvas-pro jspdf
```

### 3. Run the dev server

```bash
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`) in your browser.

---

## 📥 Exporting to PDF

1. Fill in your personal details, education, experience, and languages.
2. Click **Download as PDF** at the bottom of the form panel.
3. The resume preview (right side) is captured and saved as `resume.pdf` in your downloads folder.

Under the hood, the app:
1. Takes a high-resolution screenshot of the preview panel with `html2canvas-pro`.
2. Feeds that image into `jsPDF`, sized to fit a single A4 page whenever possible (avoiding an awkward, mostly-empty second page).

---

## 🛠️ Troubleshooting

| Problem | Likely Cause | Fix |
|---|---|---|
| `Attempting to parse an unsupported color function "oklch"` | Using the original `html2canvas` package with Tailwind v4 | Uninstall `html2canvas`, install `html2canvas-pro` |
| Blank page / nothing renders | A broken `ref` or undefined variable in `App.jsx` | Check the browser console for errors; make sure every `ref={...}` points to a `useRef()` that's actually declared |
| PDF has an extra near-empty second page | Rounding pushed content just past one A4 page | Handled automatically — content is scaled to fit one page when it's close, with a small tolerance for multi-page exports |

---

## 📌 Roadmap Ideas

- [ ] Multiple resume templates/themes
- [ ] Drag-and-drop section reordering
- [ ] Save/load resume data (localStorage or account-based)
- [ ] Print-friendly styling separate from screen styling

---

## 📄 License

This project is free to use and modify for personal or educational purposes.
