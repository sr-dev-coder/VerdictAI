# Multi-LLM Answer with Verdict AI

A minimal Node.js application that queries multiple Large Language Models (LLMs) simultaneously, collects their responses, and uses another AI model to evaluate and generate the best final answer.

Instead of relying on a single AI model, this project combines the strengths of multiple models to improve answer quality.

## Features

- Query multiple AI models in parallel
- AI-powered answer evaluation
- Easy to add new providers
- Built with JavaScript

                 User Prompt
                      │
                      ▼
           ┌──────────────────────┐
           │ Response Orchestrator│
           └──────────────────────┘
               │           │
               ▼           ▼
          OpenAI       Gemini
               │           │
               └─────┬─────┘
                     ▼
            Collect Responses
                     │
                     ▼
              AI Evaluator
                     │
                     ▼
              Final Response

              ## Installation

```bash
git clone <repo-url>

cd project

npm install
```

## Environment Variables

Create a `.env` file.

```env
OPENAI_API_KEY=your_key
GEMINI_API_KEY=your_key
```

## How It Works

1. User submits a prompt.
2. The orchestrator sends the prompt to multiple LLMs in parallel.
3. Responses are collected asynchronously.
4. An evaluator LLM compares all responses.
5. The evaluator produces a single, high-quality final answer.
6. The final response is returned to the user.