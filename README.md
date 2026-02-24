# Ravi Teja Muppirisetty — Portfolio

Personal developer portfolio built with Next.js 14 + Tailwind CSS.

## 🚀 Run Locally

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 🌐 Deploy to Vercel

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Ravi portfolio"
```
Create a new repo at https://github.com/new, then:
```bash
git remote add origin https://github.com/22r01a6248/portfolio.git
git branch -M main
git push -u origin main
```

### Step 2 — Install Vercel CLI
```bash
npm install -g vercel
```

### Step 3 — Login
```bash
vercel login
```

### Step 4 — Deploy
```bash
vercel         # preview deploy
vercel --prod  # production deploy
```

Follow all default prompts. Your site will be live in ~60 seconds!

---

## ✏️ Update Your Info

| What | File |
|---|---|
| Name, tagline | `components/Hero.tsx` |
| Bio, education | `components/About.tsx` |
| Projects | `components/Projects.tsx` |
| Skills & proficiency | `components/Skills.tsx` |
| Certifications | `components/Certifications.tsx` |
| Email, phone, social | `components/Contact.tsx` |
| Footer links | `components/Footer.tsx` |
| Page title & meta | `app/layout.tsx` |
