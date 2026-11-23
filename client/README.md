# 🤖 Interviewly AI — Frontend

This directory contains the **React 19 + Vite** client for Interviewly AI.

> 📚 For complete setup instructions, system architecture, backend APIs, environment variables, features, credits, and deployment notes, read the [project README](../README.md).

## 🚀 Run the Client

```bash
npm install
npm run dev
```

The development server normally runs at `http://localhost:5173`.

## 🔐 Required Environment

Create `client/.env`:

```env
VITE_SERVER_URL= *****************
VITE_FIREBASE_APIKEY=your_firebase_web_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## 🧰 Main Responsibilities

- Firebase Google authentication
- Redux user and credit state
- Resume PDF upload
- Interview setup and timed sessions
- Browser speech synthesis and recognition
- AI feedback and report display
- Interview history
- Razorpay checkout

## 📦 Commands

```bash
npm run dev      # Development server
npm run build    # Production build
npm run lint     # ESLint check
npm run preview  # Preview production build
```
