# CoughScan 🫁

A mobile app that screens for respiratory disease (starting with TB) by combining **cough sound analysis**, **symptom details**, and **RAG-based health guidance**.

> ⚠️ **CoughScan is a screening aid, not a diagnosis.** Only a doctor's tests (such as a sputum test or chest X-ray) can confirm a condition.

## Problem

Many people with tuberculosis are diagnosed late or missed. Symptom questions alone miss many cases, and access to testing is limited. CoughScan helps adults with a cough decide whether they should be referred for a confirmatory test, using a phone they already own.

## Features

- Animated React Native app: welcome, login, OTP, patient home
- Patient details form before recording
- Cough recording and playback
- Backend audio pipeline: format conversion, quality check, cough detection, feature extraction
- Rule-based triage (Low / Medium / High) with the reasons shown
- RAG guidance: retrieves passages from a health knowledge base and writes guidance from them only
- Articles, nearby doctors (call and open in Maps) and an AI Q&A chat

## Project status

| Part | Status |
|---|---|
| UI and animations | Working |
| Login and OTP | **Demo only** (password `cough123`, OTP `123456`) |
| Audio pipeline | Working |
| Audio risk model | **Not trained**; needs labelled data (`backend/train.py`) |
| Triage rules | Working, **needs doctor review** |
| RAG guidance | Working; knowledge files are **samples to be medically reviewed** |
| Doctors and articles | Sample data |
| Push notifications, cloud storage, deployment | Planned |

Until the audio model is trained, results use symptoms only and the app says so.

## How it works

```
Phone (React Native)
   │  audio + patient details
   ▼
FastAPI backend
   ├─ ffmpeg → 16 kHz mono WAV
   ├─ quality check → ask to re-record if bad
   ├─ cough detection → MFCC + spectral features
   ├─ classifier (if trained) → audio score
   ├─ triage rules → level + reasons
   └─ RAG: retrieve from knowledge/ → LLM (or retrieval-only) → guidance
   ▼
Result screen
```

RAG does not analyse audio. The classifier handles the sound, and RAG writes guidance from retrieved text.

## Tech stack

- **App:** React Native, Expo, TypeScript, React Navigation, expo-audio
- **Backend:** Python, FastAPI, librosa, scikit-learn, sentence-transformers
- **LLM (optional):** Anthropic API, otherwise retrieval-only guidance

## Project structure

```
coughscan/
├── App.tsx
├── src/
│   ├── api.ts
│   ├── components/
│   ├── screens/
│   └── data/
└── backend/
    ├── app/            # API, audio, triage, RAG
    ├── knowledge/      # markdown files used by RAG
    ├── models/         # trained model (git-ignored)
    ├── dataset/        # training audio (git-ignored)
    └── train.py
```

## Getting started

### Prerequisites

Node.js (LTS), Git, VS Code, Android Studio with an emulator, Python 3.11 or 3.12, and FFmpeg.

```powershell
winget install Gyan.FFmpeg
```

### 1. Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Open http://localhost:8000/docs to test the API.

Create `backend/.env`:

```
ANTHROPIC_API_KEY=
LLM_MODEL=claude-sonnet-5-5
```

Leave the key empty to use retrieval-only guidance. Never commit `.env`.

### 2. App

```powershell
npm install
npx expo start
```

Press `a` to open the Android emulator. In `src/api.ts`, `API_URL` is `http://10.0.2.2:8000` for the emulator. On a real phone, use your PC's IP address on the same Wi-Fi.

## Training the audio model

Put labelled recordings in:

```
backend/dataset/positive/P001_cough1.wav
backend/dataset/negative/P002_cough1.wav
```

The part before `_` is the participant ID, so one person's coughs never appear in both train and test sets. Labels must come from real tests. Then run:

```powershell
cd backend
python train.py
```

It prints ROC AUC and sensitivity at 70% specificity, to compare with the WHO screening target of 90% sensitivity and 70% specificity. Restart the server to load `models/cough_model.joblib`.

## API

| Endpoint | Purpose |
|---|---|
| `GET /health` | Server status and whether the audio model is loaded |
| `POST /analyze` | Multipart `audio` file + `patient` JSON → risk level, reasons, guidance |
| `POST /chat` | `{ "message": "..." }` → answer from the knowledge base |

## Privacy

Uploaded audio is processed in a temporary folder and deleted afterwards. If you add storage later, ask for consent and let users delete their data.

## Limitations

- Cough sound analysis is a research area. Models often perform worse on new populations, so validate on local data before relying on results.
- The cough finder is energy-based and crude.
- Triage rules and knowledge files must be reviewed by medical professionals.

## Roadmap

- Real login and OTP
- Train and validate the audio model, then try HeAR embeddings
- Deploy the backend to Azure
- Push notifications
- Real nearby doctors from a places API

## License

Add a license before sharing publicly.
