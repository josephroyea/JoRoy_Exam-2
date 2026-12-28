# JoRoy-Exam-2

A responsive, client-side examination practice app for the IIM Lucknow Executive Programme in Artificial Intelligence for Business.

## Included
- Three independent 100-question modules: Deep Learning Algorithms; Applications of AI/ML; GenAI / AI in Cloud.
- One question at a time with four selectable options.
- Immediate green/red answer feedback and correct-answer highlighting.
- Explanation dialog with a close/continue action.
- End-of-module score out of 100, with retry and module switching.
- Responsive layout, accessible button semantics, original SVG logo and favicon.
- No API keys, database or external service required.

## Technology
Next.js 14 App Router, React, TypeScript, Tailwind CSS, Lucide-ready dependencies.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to GitHub and Vercel
1. Extract the ZIP.
2. Create a new GitHub repository and push the project files to its root.
3. In Vercel, choose **Add New → Project**, import the GitHub repository.
4. Keep the detected Next.js framework and default build command (`npm run build`).
5. Deploy. No environment variables are required.

## Question bank
The application reads `data/questions.json`. Each module contains 100 entries with `id`, `question`, four `options`, zero-based `answer`, `explanation` and `topic`. You can edit this JSON to replace or refine questions without changing the UI.

**Content note:** The full verbatim text of the previously generated 300-question conversation bank was not available as a reusable file in the project workspace. This package therefore includes a fresh 300-entry practice bank aligned to the three requested syllabi, rather than claiming to reproduce the earlier wording exactly. Review the questions and explanations academically before using them as an official assessment bank.

## Suggested next enhancements
- Timed mock examination mode with configurable duration.
- Topic-wise analytics and incorrect-question review.
- Shuffle questions and options; bookmark difficult questions.
- Exportable score report and optional learner profiles.
