# 🚀 PagePulse

A modern web application that analyzes any public webpage and provides useful SEO and accessibility insights in seconds.

## 🌐 Live Demo

https://page-pulse-sand.vercel.app

## 📂 GitHub Repository

https://github.com/singhnilesh9986/page-pulse

---

## ✨ Features

- Analyze any public webpage
- HTTP status detection
- Response time measurement
- Page title extraction
- Meta description extraction
- H1 tag count
- Missing image ALT text count
- Approximate word count
- Responsive and modern UI
- Robust error handling

---

## 🛠️ Tech Stack

### Frontend
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

### Backend
- Next.js Route Handlers
- Cheerio (HTML Parsing)

---

## 📦 Installation

Clone the repository

```bash
git clone https://github.com/singhnilesh9986/page-pulse.git
```

Go to the project directory

```bash
cd page-pulse
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Visit

```
http://localhost:3000
```

---

## 📡 API

### Endpoint

```
POST /api/analyze
```

### Request

```json
{
  "url": "https://example.com"
}
```

### Successful Response

```json
{
  "status": 200,
  "responseTime": 243,
  "title": "Example Domain",
  "metaDescription": "...",
  "h1Count": 1,
  "missingAltCount": 0,
  "wordCount": 185
}
```

---

## ❌ Error Handling

The application gracefully handles:

- Missing URL
- Invalid URL
- Unsupported protocol
- Network errors
- Request timeout
- Non-HTML pages
- Internal server errors

---

## 🧪 Testing

The project includes automated tests covering:

- Happy path
- Invalid URL
- Missing URL
- Timeout handling
- Non-HTML response handling

---

## 📁 Project Structure

```
app/
components/
lib/
public/
```

---

## 💡 Design Decisions

### 1. Next.js App Router

Used the App Router to keep API routes and frontend in one project, simplifying development and deployment.

### 2. Cheerio for HTML Parsing

Cheerio provides fast and lightweight server-side HTML parsing without requiring a browser environment.

### 3. Defensive Error Handling

Input validation, timeout protection, and content-type validation ensure reliable behavior even when external websites respond unexpectedly.

---

## 🔮 Future Improvements

- Lighthouse integration
- Broken link detection
- Open Graph preview
- Export reports as PDF
- SEO score calculation
- Performance history

---

## 📜 Built For

Digital Heroes – Software Development Task A & Task B

---

## 👨‍💻 Author

Nilesh Singh