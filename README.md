
# Gemini Chat Clone

A clean, minimalist AI chatbot built with React and the Google Gemini SDK. This application mirrors the look and feel of the official Gemini interface while providing a robust platform for text-based conversations.

## Features

- **ChatGPT/Gemini Style UI**: Modern dark theme with smooth transitions and responsive layout.
- **Persistent Chat History**: Maintains context within the session using Gemini's chat API.
- **Real-time Interaction**: Visual loading indicators (typing dots) for bot responses.
- **Markdown Support**: Bot responses are rendered with full text formatting support.
- **Smart Auto-scroll**: Automatically scrolls to the latest message as it arrives.
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop screens.

## Getting Started

### Prerequisites

- Node.js installed on your machine.
- A Google Gemini API Key. You can get one from the [Google AI Studio](https://aistudio.google.com/).

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

### Set Gemini API Key

This application uses the `process.env.API_KEY` environment variable. Ensure it is set in your development environment or a `.env` file at the root of the project:

```env
API_KEY=your_gemini_api_key_here
```

### Run Locally

Start the development server:

```bash
npm run dev
```

The app should now be running at `http://localhost:5173`.

## Project Structure

- `components/`: Reusable UI components (Header, ChatWindow, MessageBubble, InputBox).
- `services/`: API integration logic using `@google/genai`.
- `types.ts`: Global TypeScript definitions.
- `App.tsx`: Main application state management.
