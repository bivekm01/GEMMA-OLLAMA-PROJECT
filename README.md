<div align="center">
  <img src="https://img.shields.io/badge/Status-Hackathon_Ready-success?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/badge/Frontend-React%20%7C%20Vite%20%7C%20Tailwind-blue?style=for-the-badge" alt="Frontend" />
  <img src="https://img.shields.io/badge/Backend-FastAPI%20%7C%20Python-green?style=for-the-badge" alt="Backend" />
  <img src="https://img.shields.io/badge/AI-Ollama%20%7C%20Phi3-orange?style=for-the-badge" alt="AI" />
  <img src="https://img.shields.io/badge/Deployment-Google%20Cloud%20Run-blueviolet?style=for-the-badge" alt="Deployment" />

  <br />
  <br />

  # 🧠 GyaanSetu AI

  **Your personal offline-first AI tutor, bridging the gap between curiosity and knowledge.**
</div>

<br />

## 📖 Project Overview

**GyaanSetu AI** is a premium, full-stack educational platform designed to provide an interactive and distraction-free learning experience for students. Built with an architecture focused on privacy, offline resilience, and high performance, the platform connects a beautiful React/Tailwind frontend to a robust FastAPI backend. 

Crucially, GyaanSetu relies on **local AI models** via Ollama (specifically utilizing the `phi3` engine) to deliver instant, high-quality, and completely offline educational assistance.

## 🚀 Features

- **Premium Glassmorphism UI**: High-end futuristic design with fluid animations, dynamic blobs, and dark/light mode optimizations.
- **Multilingual Support**: Inclusive learning with native interfaces in English, Hindi, and Nepali.
- **Responsive Architecture**: Works flawlessly across mobile, tablet, and desktop environments.
- **Offline AI Processing**: Runs on local hardware using Ollama without sending sensitive student queries to the cloud.
- **Streaming Responses**: Real-time token streaming gives a fast, conversational, ChatGPT-like interface.
- **Cloud-Ready Containers**: Fully dockerized backend and frontend, optimized for stateless execution on Google Cloud Run.
- **Vision Capable**: Designed with support for drag-and-drop image uploads for multimodal learning.

## 💻 Tech Stack

### Frontend
- **Framework**: React 18 & Vite
- **Styling**: Tailwind CSS, Vanilla CSS Animations
- **Icons**: Lucide React
- **Hosting**: Dockerized Nginx (Cloud Run Compatible)

### Backend
- **Framework**: FastAPI, Uvicorn
- **AI Integration**: Python `ollama` SDK (Async mode)
- **Data Handling**: Pydantic
- **Containerization**: Docker & Python 3.10-slim

## 🤖 Offline AI via Ollama

GyaanSetu AI is engineered for privacy and low-resource environments. Instead of relying on expensive external APIs (like OpenAI), the backend connects directly to a local **Ollama** instance. 
1. **Model**: Configured to run `phi3` out of the box (extremely lightweight and efficient for educational reasoning).
2. **Streaming**: Utilizes `ollama.AsyncClient` to stream inference results to the frontend via Server-Sent Events (SSE).
3. **Resilience**: Implements graceful timeouts and error handling if the local AI engine goes offline.

## 🛠️ Installation & Local Setup

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- [Ollama](https://ollama.com/) (Running locally)
- Download the model: `ollama run phi3`

### 1. Backend Setup
```bash
# Navigate to backend
cd backend

# Create & activate virtual environment
python -m venv venv
# Windows: venv\Scripts\activate
# Linux/Mac: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the FastAPI server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Frontend Setup
```bash
# Open a new terminal and navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```
The application will be available at `http://localhost:5173`.

## ☁️ Deployment Instructions (Google Cloud Run)

The project includes highly optimized, production-ready `Dockerfile` configurations that cleanly separate static asset generation and Python ASGI serving.

To deploy on **Google Cloud Run**:

```cmd
# 1. Authenticate and set project
gcloud auth login
gcloud config set project <YOUR_PROJECT_ID>

# 2. Deploy Backend
cd backend
gcloud run deploy gyaansetu-backend --source . --region us-central1 --allow-unauthenticated

# 3. Deploy Frontend
cd ../frontend
gcloud run deploy gyaansetu-frontend --source . --region us-central1 --allow-unauthenticated --set-env-vars=VITE_BACKEND_URL=<BACKEND_URL_FROM_STEP_2>
```

> **Note on Cloud Deployments:** Because standard Cloud Run instances are stateless and do not include GPU accelerators by default, the Ollama engine will need to be configured as an external endpoint or hosted on a Compute Engine instance with GPU access for production performance.

## 📸 Screenshots
*(Add your stunning UI screenshots here!)*
- Landing Page
- Chat Interface (Dark Mode)
- Chat Interface (Light Mode)

## 🔮 Future Improvements
- [ ] Add Whisper for Voice-to-Text inputs.
- [ ] Implement robust user authentication (Clerk/Firebase).
- [ ] Expand the offline AI cache for sub-second retrieval of common physics/math questions.
- [ ] Add direct support for `gemma:2b` as an alternative local model.

---
**Built with 🤍 for the future of education.**