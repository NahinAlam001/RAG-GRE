# **App Name**: QuantSage

## Core Features:

- User Authentication: Secure user authentication using Firebase Auth with email/password and Google Sign-In, with anonymous sessions for trial users.
- AI Tutor: RAG-powered chat interface for answering GRE Quant questions using a tool to incorporate the context from a vector database of practice questions and the Formula-Book-GRE-Quant-School.pdf.
- Dynamic Quizzes: Dynamic quiz system that pulls questions from Firestore, filtered by topic and difficulty, with performance tracking.
- Performance Dashboard: Performance dashboard displaying user progress, scores, and analytics using data stored in Firestore, updated in realtime using the Firebase SDK.
- Workspace UI: Workspace UI with a chat panel on the left and a quiz/explanation dashboard on the right, rendered with LaTeX support via MathJax.

## Style Guidelines:

- Primary color: Deep slate blue (#4A6572) to evoke a sense of intellect and calm concentration.
- Background color: Very light slate blue (#F0F4F7), a subtle complement to the primary, reinforcing a sense of focus and tranquility.
- Accent color: Soft, muted teal (#668E8C), provides visual interest and a modern touch, analogous to slate blue.
- Body and headline font: 'Inter' sans-serif, offering a modern, neutral, and highly readable typeface for both headlines and body text, suitable for long-form content and interface elements.
- Clean, minimalist icons that represent GRE quant concepts. For example, using a graph icon for statistics or a compass for geometry. Use a consistent style across all icons to maintain a professional and cohesive look.
- Left panel (30%): Chat interface. Right panel (70%): Quiz and explanations. Maintain a clear visual hierarchy to enhance the user experience.
- Subtle transitions and animations to enhance user experience. For instance, a smooth transition when loading new quiz questions.