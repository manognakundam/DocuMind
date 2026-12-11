# AI Usage and Development Notes – DocuMind

## 1. AI Tools Used

Two AI assistants were used during the development of DocuMind:

- **ChatGPT:** Used for implementation guidance, debugging, understanding technical concepts, reviewing code structure and resolving development issues.
- **Claude:** Used as an additional AI assistant for development support, exploring implementation approaches and understanding code-related problems.

AI tools were used as development assistants. The application logic, integration and testing were carried out as part of the project development process.

## 2. AI Models Used in the Application

DocuMind uses locally running AI models through Ollama:

| Model | Purpose |
|---|---|
| Qwen 2.5 (3B) | Generates answers to user questions |
| Nomic Embed Text | Converts document text and queries into embeddings |

## 3. RAG Implementation

DocuMind uses Retrieval-Augmented Generation (RAG) to answer questions based on uploaded PDF documents.

The process involves:

1. Extracting text from uploaded PDFs.
2. Dividing extracted text into smaller chunks.
3. Generating embeddings for document content.
4. Retrieving relevant document content for a user query.
5. Providing retrieved context to the language model.
6. Generating an answer based on the retrieved context.
7. Displaying relevant source references.

## 4. Development Prompts and AI Instructions

Examples of prompts used during development:

- "Help me build a document question-answering application using Next.js, TypeScript and Express.js."
- "Explain how to implement Retrieval-Augmented Generation for PDF documents."
- "Help me debug errors in my frontend and backend integration."
- "Explain how to connect a locally running Ollama model to an Express backend."
- "Help me implement user authentication and document management."
- "Review the implementation and explain potential issues without unnecessarily changing working code."

The AI assistants were also instructed to prioritize understandable code, explain implementation steps and avoid unnecessary changes to working functionality.

## 5. Example of AI Error and How It Was Caught

During frontend development, an error occurred:

**Error:** `Cannot read properties of undefined (reading 'map')`

The issue occurred when the frontend attempted to use the `.map()` method on data that was undefined.

**How it was identified:**

- The error appeared in the browser console.
- The affected frontend component was inspected.
- The API response and the data expected by the component were checked.

**How it was addressed:**

The frontend data handling was examined and corrected so that the component could safely handle the returned data before attempting to render a list.

This highlighted the importance of checking actual API responses and testing AI-assisted code instead of assuming generated implementations are always correct.

## 6. Important Observations

- AI-generated code can contain incorrect assumptions or implementation errors.
- Generated answers may be inaccurate if retrieved document context is incomplete.
- Testing and validating the application is essential.
- Source references help users verify generated answers against uploaded documents.

AI tools accelerated development and helped resolve technical challenges, but their output was reviewed and tested during implementation.

---

**Project:** DocuMind – Chat With Your Documents  
**Development Assistance:** ChatGPT and Claude  
**Application AI Runtime:** Ollama
