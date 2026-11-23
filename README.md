# 🤖 Interviewly AI — AI Interview Practice Platform


**Interviewly AI** is a full-stack mock interview platform that combines an animated AI interviewer, resume analysis, voice interaction, timed questions, AI-generated feedback, performance reports, interview history, credit management, and Razorpay payments.


---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🧭 How the Project Works](#-how-the-project-works)
- [🏗️ System Architecture](#️-system-architecture)
- [🧰 Technology Stack](#-technology-stack)
- [📁 Project Structure](#-project-structure)
- [⚙️ Getting Started](#️-getting-started)
- [🔐 Environment Variables](#-environment-variables)
- [🌐 API Reference](#-api-reference)
- [🪙 Credits and Payments](#-credits-and-payments)
- [🎨 Frontend Pages](#-frontend-pages)
- [🧪 Useful Commands](#-useful-commands)
- [🚀 Production Notes](#-production-notes)
- [🤝 Contributing](#-contributing)

---

## ✨ Features

### 🎯 Personalized Interviews

- Enter a target role and years/level of experience
- Choose **Technical** or **HR** interview mode
- Select **Easy**, **Medium**, or **Hard** difficulty
- Generate exactly five AI interview questions
- Receive questions tailored to the role, mode, difficulty, projects, skills, and resume

### 📄 Resume Analysis

- Upload a PDF resume up to **5 MB**
- Extract resume text using `pdfjs-dist`
- Use OpenRouter AI to identify:
  - Target or detected role
  - Experience
  - Projects
  - Skills
- Pre-fill the interview setup fields and include extracted details in question generation

### 🗣️ Voice Interview Experience

- Animated male or female AI interviewer video
- Browser text-to-speech using the Web Speech API
- Speech recognition for answering through a microphone
- Manual text answers as an alternative
- Microphone toggle and voice subtitles
- Difficulty-based per-question time limits:
  - Easy: 60 seconds
  - Medium: 90 seconds
  - Hard: 120 seconds

### 📊 AI Evaluation and Reports

Every submitted answer is evaluated for:

- **Confidence** — clarity and presentation
- **Communication** — language and structure
- **Correctness** — accuracy and relevance
- **Final Score** — rounded average of the three dimensions

Reports also include:

- Constructive feedback
- A suggested ideal answer
- Question-wise scores
- Overall final score
- Confidence, communication, and correctness averages

### 🔐 Authentication and Accounts

- Google authentication with Firebase
- Server-side JWT stored in an HTTP-only cookie
- Automatic current-user loading
- Protected interview, history, report, and payment routes
- Logout support

### 🧾 Interview History

- View previous interviews
- See role, experience, mode, difficulty, status, date, and final score
- Open a saved report for a completed interview

### 💳 Payments and Credits

- Starter, Pro, and free plan options in the UI
- Razorpay order creation
- Signature verification with HMAC SHA-256
- Automatic credit updates after successful payment
- Credit deduction when an interview is generated

---

## 🧭 How the Project Works

```mermaid
flowchart LR
    A[👤 User] --> B[⚛️ React + Vite Client]
    B -->|Google Sign-In| C[🔥 Firebase Auth]
    C -->|Name + Email| D[🟢 Express API]
    D -->|HTTP-only JWT Cookie| B

    B -->|Resume PDF| D
    D -->|Extract PDF Text| E[📄 pdfjs-dist]
    E -->|Resume Content| F[🤖 OpenRouter]
    F -->|Role, Experience, Projects, Skills| D
    D --> B

    B -->|Role, Experience, Mode, Difficulty| D
    D -->|Validated Prompt| F
    F -->|5 Questions| D
    D -->|Create Interview + Deduct 50 Credits| G[(🍃 MongoDB)]
    D --> B

    B -->|Timed Answer| D
    D -->|Question + Candidate Answer| F
    F -->|Scores, Feedback, Ideal Answer| D
    D -->|Save Evaluation| G
    D --> B

    B -->|Finish Interview| D
    D -->|Calculate Averages| G
    D -->|Final Report| B

    B -->|Create Payment Order| D
    D -->|Razorpay Order| H[💳 Razorpay]
    H -->|Payment Result| B
    B -->|Verify Payment| D
    D -->|Verify Signature + Add Credits| G
```

### 1️⃣ Authentication

1. The user signs in with Google through Firebase.
2. The client sends the Google account name and email to the Express server.
3. The server creates or retrieves the MongoDB user.
4. A signed JWT is placed inside an HTTP-only, secure, same-site cookie.
5. Protected routes verify that cookie with `JWT_SECRET`.

### 2️⃣ Interview Setup

1. The user enters a role and experience.
2. The user selects interview mode and difficulty.
3. An optional PDF resume can be analyzed.
4. Resume text is extracted and summarized by the AI.
5. The user starts the interview.
6. The server checks the user has at least 50 credits.
7. Five questions are generated and 50 credits are deducted.

### 3️⃣ Interview Session

1. The animated interviewer introduces itself.
2. The question is displayed and spoken through the browser.
3. The microphone records speech or the candidate types a response.
4. The timer tracks the answer duration.
5. Submitting an answer sends it to the server for evaluation.
6. If time expires or no answer is provided, the result is scored as zero.
7. The candidate receives feedback before continuing.

### 4️⃣ Report Generation

After the final question:

- Question scores are aggregated
- Confidence, communication, and correctness are averaged
- The interview status changes to `completed`
- The complete report is shown and stored in MongoDB

---

## 🏗️ System Architecture

| Layer | Responsibility |
|---|---|
| **React Client** | Pages, interview UI, voice controls, Redux state, routing, Firebase login |
| **Express Server** | Authentication, AI endpoints, payments, validation, interview lifecycle |
| **MongoDB** | Stores users, interviews, answers, reports, and payment records |
| **OpenRouter** | Resume extraction, question generation, and answer evaluation |
| **Firebase** | Google sign-in on the browser |
| **Razorpay** | Hosted checkout, order creation, and payment verification |

---

## 🧰 Technology Stack

### Frontend

- React 19
- Vite 8
- React Router DOM
- Redux Toolkit and React Redux
- Axios
- Tailwind CSS 4
- Motion
- React Icons
- Recharts
- React Circular Progressbar
- jsPDF and jsPDF-AutoTable
- Firebase Authentication

### Backend

- Node.js
- Express 5
- Mongoose and MongoDB
- JSON Web Tokens
- Cookie Parser
- CORS
- Multer
- pdfjs-dist
- Axios
- Razorpay SDK
- crypto
- dotenv
- Nodemon

---

## 📁 Project Structure

```text
AIInterviewer/
├── README.md
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/             # Interview videos and images
│   │   ├── components/         # Setup, interview, report, navbar, footer
│   │   ├── config/             # Server URL configuration
│   │   ├── pages/              # Home, auth, history, pricing, report
│   │   ├── redux/              # Redux store and user state
│   │   ├── utils/              # Firebase configuration
│   │   ├── App.jsx             # Application routes
│   │   └── main.jsx            # React entry point
│   ├── package.json
│   └── vite.config.js
└── server/
    ├── config/                 # MongoDB and JWT configuration
    ├── controllers/            # Auth, user, interview, and payment logic
    ├── middlewares/            # Authentication and resume upload
    ├── models/                 # User, Interview, and Payment schemas
    ├── routes/                 # Express route definitions
    ├── services/               # OpenRouter and Razorpay integrations
    ├── index.js                # Express server entry point
    └── package.json
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB Atlas or a local MongoDB instance
- A Firebase project with Google Authentication enabled
- An OpenRouter API key
- Razorpay test API credentials
- A modern browser that supports Web Speech and speech recognition

### 1. Clone the Project

```bash
git clone <your-repository-url>
cd AIInterviewer
```

### 2. Install Dependencies

```bash
cd server
npm install

cd ../client
npm install
```

### 3. Configure the Environment

Create `server/.env` and `client/.env` using the variables listed below.

### 4. Start the Backend

```bash
cd server
npm run dev
```

The API starts on `http://localhost:5000` by default.

### 5. Start the Frontend

Open a second terminal:

```bash
cd client
npm run dev
```

Vite will print the browser URL, normally `http://localhost:5173`.

---

## 🔐 Environment Variables

### 🖥️ Server — `server/.env`

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_long_random_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URL=http://localhost:5173
```

| Variable | Purpose |
|---|---|
| `PORT` | Express server port |
| `MONGODB_URL` | MongoDB connection string |
| `JWT_SECRET` | Signs and verifies authentication cookies |
| `OPENROUTER_API_KEY` | Calls the OpenRouter chat completions API |
| `RAZORPAY_KEY_ID` | Creates and identifies Razorpay orders |
| `RAZORPAY_KEY_SECRET` | Verifies Razorpay payment signatures |
| `CLIENT_URL` | Allowed frontend origin for CORS |

### 🌐 Client — `client/.env`

```env
VITE_SERVER_URL=http://localhost:5000
VITE_FIREBASE_APIKEY=your_firebase_web_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

| Variable | Purpose |
|---|---|
| `VITE_SERVER_URL` | Express API base URL |
| `VITE_FIREBASE_APIKEY` | Firebase Web API key |
| `VITE_RAZORPAY_KEY_ID` | Razorpay checkout key |

> ⚠️ Never commit real API keys or secrets. Keep `.env` files private and rotate credentials if they are exposed.

---

## 🌐 API Reference

All interview, user, and payment routes require authentication unless otherwise stated.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/google` | Create/retrieve a user and issue the JWT cookie |
| `GET` | `/api/auth/logout` | Clear the authentication cookie |

### User

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/user/current-user` | Get the authenticated MongoDB user |

### Interview

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/interview/resume` | Upload and analyze a PDF resume |
| `POST` | `/api/interview/generate-questions` | Generate five questions and create an interview |
| `POST` | `/api/interview/submit-answer` | Submit, evaluate, and store an answer |
| `POST` | `/api/interview/finish` | Calculate and return the final interview report |
| `GET` | `/api/interview/get-interview` | List the authenticated user's interviews |
| `GET` | `/api/interview/report/:id` | Get a saved interview report |

### Payment

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/payment/order` | Create a Razorpay order |
| `POST` | `/api/payment/verify` | Verify payment signature and add credits |

---

## 🪙 Credits and Payments

- New users default to **500 credits** in the MongoDB user model.
- Generating an interview requires **50 credits**.
- Credits are reduced after successful question generation.
- The pricing page presents free, starter, and pro credit packages.
- Razorpay payment records are stored with order and payment IDs.
- Credits are added only after Razorpay signature verification succeeds.

The payment flow is:

```text
Select plan
  -> Create Razorpay order
  -> Open Razorpay checkout
  -> Return payment identifiers
  -> Verify HMAC SHA-256 signature
  -> Mark payment as paid
  -> Add package credits to the user
```

---

## 🎨 Frontend Pages

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Landing page and primary navigation |
| `/auth` | Authentication | Google sign-in |
| `/interview` | Interview Workspace | Resume setup, AI interview, and interview report |
| `/history` | Interview History | View previous attempts |
| `/report/:id` | Interview Report | Open a stored report |
| `/pricing` | Pricing | Choose a credit package |

---

## 🧪 Useful Commands

### Frontend

```bash
cd client
npm run dev      # Start Vite development server
npm run build    # Create production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build
```

### Backend

```bash
cd server
npm run dev      # Start with Nodemon
node index.js    # Start directly
```

---

## 🚀 Production Notes

- Set `CLIENT_URL` to the deployed frontend origin.
- Set `VITE_SERVER_URL` to the deployed API origin.
- Deploy over HTTPS so secure HTTP-only cookies work correctly.
- Configure Firebase authorized domains.
- Use live Razorpay credentials and validate checkout server-side.
- Add a custom MongoDB database name or connection options if required.
- Browser speech support varies; the project gracefully falls back where APIs are unavailable.
- Add appropriate CORS, rate limiting, request-size limits, logging, and monitoring before public deployment.
- Consider cleaning uploaded resume files reliably after every analysis failure or timeout.

---

## 🤝 Contributing

1. Fork the repository.
2. Create a focused feature branch.
3. Keep API changes, UI changes, and database schema changes synchronized.
4. Run the client build and lint checks.
5. Test authentication, resume upload, interview generation, report creation, and payment verification.
6. Open a pull request with a clear summary and testing notes.

---

<div align="center">

**Practice smarter. Speak confidently. Interview successfully.** 🚀

</div>
