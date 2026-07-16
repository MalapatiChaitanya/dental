# Mukul Dental Hospital Portal

A modern, highly accessible, and fast-loading portal for Mukul Dental Clinic, designed to connect patients with clinical services and manage appointments.

## 📝 Overview

The Mukul Dental Hospital Portal serves as the digital front door for Dr. Mukul's oral surgery and dental practice in Bengaluru. It presents treatment options, clinic schedules, accessibility guidelines, and patient booking forms in a responsive, lightweight, and modern layout.

## ❌ Problem

Local clinic websites are often outdated, not mobile-responsive, and slow to load, making it hard for dental patients to find business hours or request appointments. Inaccessible designs and complex booking forms lead to user frustration and lost opportunities for patient care.

## 🛠️ Solution

A custom healthcare portal focused on accessibility, performance, and simplicity:
- **Responsive & Accessible Design**: Employs clean layouts and semantic elements matching WCAG accessibility guidelines.
- **Fast Page Performance**: Optimized asset weights and script loaders to ensure pages load in under 1 second on mobile networks.
- **Reliable Appointment Intake**: Integrates EmailJS notifications to route bookings straight to clinic administration without heavy backend database upkeep.

## ✨ Features

- **Intuitive Booking UI**: Clean booking forms with validated inputs, preventing empty or corrupted submissions.
- **Localized SEO strategy**: Implements schema markup for healthcare providers to optimize Google search result cards.
- **Treatment Directory**: Detailed cards showcasing procedures (MDS Oral and Maxillofacial Surgery, clinic schedules, and services).
- **Interactive Map & Contact Workflow**: Direct phone dials, WhatsApp triggers, and embedded maps for patient directions.

## 🚀 Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **Notifications**: EmailJS integration
- **Deployment**: Lovable App Service

## 📐 Architecture

The application is structured as a client-side single page app (SPA) with secure external API integrations:

```text
  ┌────────────────┐         Email Notification         ┌────────────────┐
  │ Patient Form   │ ──────────────────────────────────>│    EmailJS     │
  │ (React Client) │                                    │  Notification  │
  └────────────────┘                                    └───────┬────────┘
                                                                │
                                                                ▼
                                                        ┌────────────────┐
                                                        │ Clinic Admin   │
                                                        └────────────────┘
```

## 📂 Folder Structure

```text
mukul-dental/
├── public/                # Logos and local assets
├── src/
│   ├── components/        # Form validation and schedule cards
│   ├── App.tsx            # Main layout and email bindings
│   ├── index.css          # Styling entry point
│   └── main.tsx
├── package.json
└── vite.config.ts
```

## 📸 Screenshots

*Screenshots placeholder: Please add screenshots of the home screen and booking form here.*

## ⚙️ Installation

Ensure you have Node.js (v18+) installed.

1. Clone the repository:
   ```bash
   git clone https://github.com/MukulMBR/mukulmbr-dental.git
   ```
2. Navigate to the project directory:
   ```bash
   cd mukulmbr-dental
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## 💻 Running Locally

Start the development server:
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

## 🔮 Future Improvements

- **Doctor's Blog**: Simple section for oral health tips and postoperative care instructions.
- **Review Hub**: Embed real Google Reviews dynamically to build local patient trust.
- **Interactive FAQ**: Dropdown Q&A list covering common surgical questions.

## 🧠 Lessons Learned

- **Static Form Routing**: EmailJS is a cost-effective, secure way to handle client inquiries without spinning up separate server nodes.
- **Typography & Accessibility**: High contrast ratios and responsive typography size definitions ensure a better experience for elderly patients.

## 👤 Author

- **Mukul Bushi Reddy M** - *Product Engineer* - [@MukulMBR](https://github.com/MukulMBR)

## 📄 License

This project is licensed under the MIT License.
