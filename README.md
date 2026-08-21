# 🎤 Speak Up

> **An AI-powered English speaking coach that helps learners think faster, speak better, and build confidence.**

Speak Up is an adaptive English speaking platform powered by **Google Gemini**. Instead of relying on static grammar exercises and vocabulary lists, Speak Up creates dynamic speaking experiences around the learner.

It combines **conversational AI, speech recognition, AI evaluation, adaptive learning, and gamification** into one continuous learning loop.

> **Learn → Speak → Get feedback → Improve → Speak again**

---

## 💡 The Problem

Learning English and **speaking English confidently** are two different things.

Many learners know vocabulary and grammar but struggle when they have to:

* Think of an answer spontaneously
* Speak without preparing
* Maintain a conversation
* Find the right words quickly
* Organize their thoughts
* Speak confidently in interviews or real-world situations

Traditional language-learning platforms often rely on predefined exercises.

**Speak Up focuses on the gap between knowing English and actually using it.**

---

# 🧠 The Solution

Speak Up acts as an **AI speaking coach**, generating personalized speaking experiences based on each learner's:

* English proficiency
* Previous speaking performance
* Interests
* Vocabulary
* Common mistakes
* Speaking confidence
* Learning history

Instead of giving every learner the same exercise, Gemini dynamically generates scenarios, conversations, speaking prompts, vocabulary challenges, and feedback.

---

# 🚀 Core Features

## 💬 AI Conversations

Practice realistic conversations with an AI speaking partner.

### Daily Conversations

Examples:

* Ordering food
* Meeting a new classmate
* Asking for directions
* Discussing weekend plans
* Calling customer support

### Interview Practice

Gemini can generate:

* HR interviews
* Internship interviews
* Software engineering interviews
* College placement interviews
* Leadership interviews

Users can even provide a custom role:

> "I am applying for a software engineering internship."

Gemini generates an appropriate interviewer persona, questions, follow-ups, and evaluation criteria.

### Real-Life Situations

Practice situations such as:

* Airport immigration
* Hotel check-in
* Team meetings
* Presentations
* Asking for help
* Negotiating deadlines

---

# 🎤 Speak with Confidence

A dedicated speaking practice section inspired by **Toastmasters-style speaking activities**.

## 🎲 Table Topics

Learners receive dynamically generated impromptu speaking prompts.

For example:

> "If you could change one thing about education, what would it be?"

Choose a speaking duration:

**30 sec · 60 sec · 90 sec · 2 min**

Gemini evaluates:

* Fluency
* Clarity
* Confidence
* Vocabulary
* Grammar
* Structure
* Relevance
* Examples
* Filler words

Common filler words such as:

`um · uh · like · you know · basically`

are also detected.

The goal is simple:

**Think on your feet. Speak clearly. Build confidence.**

---

# 🌱 Word of the Day

Every day, Gemini selects a useful word based on the learner's:

* Current level
* Previous vocabulary
* Common mistakes
* Interests
* Learning goals

Each word includes:

* Definition
* Pronunciation
* Example sentence
* Usage tip
* Difficulty

But learning doesn't stop at reading.

The learner must **speak an original sentence using the word**.

Gemini evaluates whether the word was used:

* Correctly
* Naturally
* In the right context
* With appropriate grammar

This makes vocabulary an active speaking skill rather than passive memorization.

---

# 🌿 My Word Garden

Vocabulary becomes a visual progression system.

Words move through:

```text
New
 ↓
Practicing
 ↓
Growing
 ↓
Mastered
```

Each word tracks:

* Definition
* Example
* Date learned
* Successful uses
* Mastery status

The more consistently the learner practices, the more their vocabulary garden grows.

---

# 🧠 AI-Powered Evaluation

After a speaking session, the transcript is evaluated by Gemini.

Instead of returning a generic response, Speak Up produces structured metrics:

```text
Overall Score
├── Fluency
├── Grammar
├── Vocabulary
├── Clarity
└── Confidence
```

It also identifies:

* Strengths
* Areas for improvement
* Corrected sentences
* Filler words
* Recommended next activity

For example:

> **"You communicated your ideas clearly and handled follow-up questions well. Try using a stronger conclusion in your next response."**

The AI acts as a **coach rather than an examiner**.

---

# 🔄 Adaptive Learning

The most important part of Speak Up is that previous performance influences future activities.

```text
                 Learner
                    │
                    ▼
             Speaking Session
                    │
                    ▼
              Gemini Evaluation
                    │
          ┌─────────┴─────────┐
          ▼                   ▼
      Strengths            Weaknesses
          │                   │
          └─────────┬─────────┘
                    ▼
             Learner Profile
                    │
                    ▼
          Personalized Activity
                    │
                    ▼
              Next Session
```

For example:

```text
Past-tense mistakes detected
          ↓
Gemini identifies weakness
          ↓
Future activities emphasize past tense
          ↓
Learner speaks again
          ↓
Performance is evaluated
```

This creates a continuous **adaptive learning loop** rather than a static curriculum.

---

# 🎮 Gamification

Speak Up uses gamification to encourage consistency.

### XP

| Activity                 |   XP |
| ------------------------ | ---: |
| Daily lesson             |  +50 |
| Conversation             |  +75 |
| Interview                | +100 |
| Word of the Day          |  +20 |
| Correct vocabulary usage |  +10 |
| Improve previous score   |  +30 |

### Levels

```text
🌱 Curious Learner
      ↓
🗣️ Conversation Starter
      ↓
🌿 Everyday Speaker
      ↓
💬 Confident Communicator
      ↓
⭐ Fluent Explorer
      ↓
🏆 English Champion
```

### Achievements

* 🔥 Flame Keeper
* 💬 Conversation Starter
* 💼 Interview Ready
* 🌍 World Explorer
* 📚 Word Collector
* 🎤 Fearless Voice

---

# ⚙️ Engineering

## 🏗️ Architecture

Speak Up separates the UI, AI, speech, and persistence layers.

```text
                    React Application
                           │
          ┌────────────────┼────────────────┐
          │                │                │
          ▼                ▼                ▼
     UI Components    Speech Service   Storage Service
          │                │                │
          │          Speech → Text       User State
          │          Text → Speech       Sessions
          │                              Vocabulary
          │                                  │
          └────────────────┬─────────────────┘
                           ▼
                    Gemini Service
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
          Scenario    Conversation   Evaluation
          Generator     Engine        Engine
              │            │            │
              └────────────┼────────────┘
                           ▼
                   Recommendation
                      Engine
```

---

# 🧩 Gemini Service Architecture

Rather than putting the entire application into one prompt, Gemini functionality is separated into specialized operations.

### `generateScenario()`

Creates a structured speaking scenario.

```json
{
  "title": "Lunch at Green Café",
  "character": {
    "name": "Maya",
    "role": "Café Manager"
  },
  "objective": "Order a meal and ask about vegetarian options",
  "vocabulary": [
    "recommend",
    "ingredient",
    "available"
  ]
}
```

### `generateConversationResponse()`

Handles individual conversational turns while maintaining context.

```text
Student speaks
      ↓
Transcript
      ↓
Conversation history
      ↓
Gemini
      ↓
Contextual response
```

The AI is instructed to keep the conversation natural rather than interrupting the learner with corrections.

### `evaluateSpeakingSession()`

Evaluates the completed transcript and returns structured scores.

```json
{
  "overallScore": 82,
  "fluency": 85,
  "grammar": 76,
  "vocabulary": 84,
  "clarity": 88,
  "confidence": 90,
  "fillerWords": 4
}
```

### `recommendNextActivity()`

Uses previous performance to determine what the learner should practice next.

---

# 🎙️ Speech Pipeline

The MVP uses browser-native speech capabilities.

```text
Microphone
    ↓
Speech Recognition
    ↓
Live Transcript
    ↓
Gemini
    ↓
AI Response
    ↓
Speech Synthesis
    ↓
Audio
```

### Speech-to-Text

Uses browser speech recognition to provide:

* Live transcripts
* Low-latency interaction
* No dedicated speech backend for the MVP

### Text-to-Speech

Gemini responses are read aloud using the browser's Speech Synthesis API.

This allows Speak Up to function as a voice-based learning experience without requiring a separate TTS service.

---

# 📊 Structured AI Outputs

Where predictable application state is required, Gemini responses are structured as JSON.

This allows the frontend to directly consume fields such as:

```text
score
feedback
strengths
improvements
vocabulary
recommendations
scenario
character
```

rather than attempting to parse natural-language responses.

This separation makes the AI layer easier to:

* Debug
* Validate
* Render
* Extend
* Test

---

# 💾 Data & State

The current prototype uses `localStorage` for persistence.

```text
User
├── name
├── level
├── XP
├── streak
└── English level

Sessions
├── scenario
├── transcript
├── score
├── feedback
└── completedAt

Vocabulary
├── word
├── mastery
├── usageCount
└── learnedAt

Achievements
├── badge
├── progress
└── unlockedAt
```

For production, this can be migrated to Firebase/Firestore for cloud persistence and multi-device synchronization.

---

# 📁 Project Structure

```text
src/
│
├── components/
│   ├── DashboardView.tsx
│   ├── LearningPathsView.tsx
│   ├── SpeakingRoom.tsx
│   ├── SpeakWithConfidenceView.tsx
│   ├── TableTopicsView.tsx
│   ├── WordOfTheDayView.tsx
│   ├── WordGardenView.tsx
│   ├── ResultsView.tsx
│   ├── RewardsView.tsx
│   ├── ProfileView.tsx
│   ├── HeaderNav.tsx
│   └── BottomNav.tsx
│
├── services/
│   ├── geminiService.ts
│   ├── speechService.ts
│   └── storageService.ts
│
├── types.ts
├── App.tsx
└── index.css
```

---

# 🛠️ Tech Stack

| Category           | Technology           |
| ------------------ | -------------------- |
| Frontend           | React                |
| Language           | TypeScript           |
| Styling            | Tailwind CSS         |
| Build Tool         | Vite                 |
| AI                 | Google Gemini API    |
| Speech Recognition | Web Speech API       |
| Text-to-Speech     | Speech Synthesis API |
| Animation          | Framer Motion        |
| Icons              | Lucide React         |
| Persistence        | localStorage         |

---

# 🔐 Security Considerations

Gemini credentials should be stored using environment variables.

```env
GEMINI_API_KEY=your_api_key_here
```

The API key should never be committed to the repository.

For production deployment, Gemini requests should be routed through a secure backend or serverless function so that the API key is not exposed in the browser.

---

# 🚀 Getting Started

### Clone

```bash
git clone https://github.com/mrithulavj/speak-up.git
cd speak-up
```

### Install

```bash
npm install
```

### Configure environment

Create a `.env` file and add your Gemini API key.

```env
GEMINI_API_KEY=your_api_key_here
```

### Run

```bash
npm run dev
```

### Build

```bash
npm run build
```

---

# 🔮 Roadmap

### AI & Voice

* [ ] Gemini Live API integration
* [ ] Real-time bidirectional voice conversations
* [ ] Advanced pronunciation analysis
* [ ] Long-term conversational memory
* [ ] More sophisticated learner modelling
* [ ] Adaptive difficulty based on historical performance

### Backend

* [ ] Firebase Authentication
* [ ] Firestore database
* [ ] Secure Gemini API proxy
* [ ] Cloud session history
* [ ] Multi-device synchronization

### Learning

* [ ] Advanced Toastmasters-inspired activities
* [ ] Debate mode
* [ ] Presentation practice
* [ ] Group discussion simulation
* [ ] Role-specific interview preparation
* [ ] Personalized learning plans

---

# 🎯 The Bigger Idea

Speak Up isn't designed to replace an English teacher.

It explores how **generative AI can become an always-available speaking practice partner**.

The system combines:

```text
Generative AI
      +
Speech Interfaces
      +
Adaptive Learning
      +
Gamification
      =
Personalized Speaking Coach
```

The goal is simple:

> **Make speaking practice accessible enough that learners actually do it every day.**

---

## 👩‍💻 Built By

**Mrithula Vijay**

Built with React, TypeScript, Google Gemini, Web Speech APIs, and a lot of experimentation around AI-powered education.
