# 🕵️‍♀️ Competitor Intelligence Spy Agent

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/Backend-FastAPI%20%7C%20LangGraph-green)
![React](https://img.shields.io/badge/Frontend-React%20%7C%20Vite-blue)
![AI](https://img.shields.io/badge/AI-Groq%20%7C%20Llama3-orange)

**A high-performance Autonomous AI Agent that conducts market research, scrapes competitor websites, and generates strategic intelligence reports in real-time.**

## 📖 Overview

The **Competitor Intelligence Spy** is an "Enterprise-Grade" full-stack application designed to automate the manual work of market research.

It uses an **Agentic Workflow** (powered by LangGraph) to:
1.  **Research:** Identify top competitors for any given company.
2.  **Infiltrate:** Asynchronously scrape their landing pages for pricing, features, and marketing copy.
3.  **Analyze:** Use Large Language Models (LLM) to synthesize a "Threat Report" with tactical recommendations.

The project features a **FastAPI** backend for robust asynchronous processing and a **React (Vite)** frontend with "Cyber-Security" themed animations using Framer Motion.

## 🚀 Key Features

* **Autonomous Agent Swarm:** Separate AI agents for Researching, Scraping, and Analyzing.
* **Real-Time Web Scraping:** Uses `AsyncHtmlLoader` to scrape multiple competitor sites in parallel.
* **Groq Inference Engine:** Powered by **Llama-3.3-70b** on Groq for sub-second AI inference speeds.
* **Structured Data Extraction:** Uses Pydantic models to ensure the AI outputs strict JSON formats.
* **Motion-Oriented UI:** A futuristic dashboard built with React, TailwindCSS, and Framer Motion.

## 🏗️ Architecture

The application follows a clean **Client-Server Architecture**:



[Image of client server architecture diagram]


* **Backend (The Brain):** Python, FastAPI, LangGraph, LangChain, Groq API.
* **Frontend (The Face):** React, Vite, Tailwind CSS, Framer Motion, Axios.

---

## 🛠️ Tech Stack

### Backend
* **Framework:** FastAPI (Python)
* **Agent Orchestration:** LangGraph & LangChain
* **LLM Provider:** Groq (Llama-3.3-70b)
* **Scraping:** BeautifulSoup4, AsyncHtmlLoader
* **Validation:** Pydantic

### Frontend
* **Framework:** React (Vite)
* **Styling:** Tailwind CSS
* **Animations:** Framer Motion
* **State/API:** Axios, React Hooks

---

## ⚡ Getting Started

### Prerequisites
* Python 3.10+
* Node.js & npm
* A [Groq API Key](https://console.groq.com/)

### 1️⃣ Backend Setup (The Brain)

```bash
# 1. Navigate to backend
cd backend

# 2. Create virtual environment (Optional but recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Setup Environment Variables
# Create a .env file in the backend folder and add your key:
echo "GROQ_API_KEY=gsk_your_actual_key_here" > .env

# 5. Run the Server
uvicorn main:app --reload
