# DocuMind – Chat With Your Documents

DocuMind is an AI-powered document interaction application that allows users to upload PDF files and ask questions about their contents using natural language.

It uses Retrieval-Augmented Generation (RAG) to retrieve relevant document content and generate context-aware answers with source references.

## Features

- User registration and login.
- Secure user authentication.
- PDF document upload.
- Ask natural-language questions about uploaded documents.
- AI-powered answers using locally running Ollama models.
- Retrieval-Augmented Generation (RAG).
- Relevant source references for answers.
- View and manage uploaded documents.
- Delete uploaded documents.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Backend | Node.js, Express.js, TypeScript |
| Database | SQLite |
| PDF Processing | pdf-parse |
| AI Runtime | Ollama |
| Chat Model | Qwen2.5 3B |
| Embedding Model | Nomic Embed Text |

## How It Works

DocuMind follows a Retrieval-Augmented Generation workflow.

1. **Document Upload:** The user uploads a PDF document.
2. **Text Extraction:** Text is extracted from the uploaded PDF.
3. **Processing:** Extracted content is prepared for retrieval.
4. **Embeddings:** The embedding model converts supported text chunks into vector representations.
5. **Storage:** Processed document data is stored for later retrieval.
6. **Question:** The user asks a question about the uploaded document.
7. **Retrieval:** Relevant document content is retrieved for the question.
8. **AI Response:** The retrieved context is provided to the chat model to generate an answer.
9. **Source References:** Relevant source information is presented alongside the answer.

This approach helps the AI answer using the uploaded document rather than relying only on its general knowledge.

## Project Structure

```text
DocuMind/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   └── app/
│   │       ├── page.tsx
│   │       ├── layout.tsx
│   │       └── globals.css
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── src/
│   ├── data/
│   │   ├── uploads/
│   │   └── documents.db
│   ├── package.json
│   └── .env
│
├── start.ps1
├── README.md
└── AI_USAGE.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm.
- Ollama installed on the system.
- Required Ollama models downloaded.

Download the models:

```bash
ollama pull qwen2.5:3b
ollama pull nomic-embed-text
```

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Backend Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
JWT_SECRET=your_secret_key
OLLAMA_URL=http://localhost:11434
CHAT_MODEL=qwen2.5:3b
EMBEDDING_MODEL=nomic-embed-text
```

Use a strong secret for `JWT_SECRET`. Never upload your actual `.env` file or secrets to GitHub.

### 3. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## Running the Application

DocuMind includes a Windows PowerShell startup script named `start.ps1`.

Once dependencies are installed and Ollama is running, open PowerShell in the project root directory and execute:

```powershell
powershell -ExecutionPolicy Bypass -File .\start.ps1
```

The script opens separate terminal windows for the backend and frontend.

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

Make sure Ollama is running and both required models are available before starting the application.

## Using DocuMind

1. Open the frontend in your browser.
2. Register a new account or log in.
3. Upload a PDF document.
4. Select the uploaded document.
5. Ask questions related to its contents.
6. Read the generated response and relevant source references.
7. Delete documents you no longer need.

## Design Decisions and Trade-offs

### Next.js and TypeScript

Next.js was selected for building the frontend, while TypeScript helps improve code maintainability and catch certain errors during development.

**Trade-off:** TypeScript requires additional type definitions and setup compared with plain JavaScript.

### Express.js Backend

Express provides a straightforward way to implement API endpoints and handle authentication, document uploads and chat requests.

**Trade-off:** More advanced API requirements would need additional middleware and architecture.

### SQLite Database

SQLite was chosen because it is lightweight and does not require a separate database server.

**Trade-off:** It is more suitable for a small application than a large system with high concurrent write traffic.

### Local AI Models with Ollama

Ollama allows the application to run language and embedding models locally.

**Trade-off:** Local models require sufficient system resources and may be slower than hosted AI services.

### Retrieval-Augmented Generation

RAG helps ground answers in the uploaded document content and provides relevant source references.

**Trade-off:** Answer quality depends on text extraction, chunking and retrieval accuracy.

## What I Chose Not to Build

The project focuses on the core PDF question-answering workflow. The following features were intentionally left out of the current scope:

- DOCX and other document format support.
- OCR for scanned PDFs and image-only documents.
- Advanced extraction of complex tables and layouts.
- Cloud-based deployment and distributed file storage.
- Streaming AI responses.
- Advanced document analytics and collaborative features.

These features could be added in future versions.

## Biggest Risks and Limitations

1. **AI Hallucinations:** The model may generate incorrect information even when document context is provided.
2. **PDF Extraction:** Complex layouts, scanned pages and tables may not be extracted accurately.
3. **Retrieval Accuracy:** Relevant information may not always be retrieved for every question.
4. **Privacy and Security:** Authentication, document ownership, file access and secret management require careful validation before production use.
5. **Performance:** Running local AI models can consume significant memory and processing resources.
6. **Scalability:** SQLite and local file storage may not be sufficient for a large number of concurrent users.

## Future Improvements

- Support for DOCX and additional file formats.
- OCR for scanned documents.
- Improved retrieval and ranking.
- Streaming responses.
- Better document previews and page-level citations.
- Cloud deployment and scalable storage.
- More comprehensive security and automated testing.

## AI Usage

AI tools were used during development for implementation guidance, debugging, understanding technical concepts and exploring possible solutions.

The AI tools used included ChatGPT and Claude. The local Ollama models power the document question-answering workflow.

Refer to [AI_USAGE.md](./AI_USAGE.md) for more details about AI assistance, prompts and a debugging example.

## Project Information

**Project Name:** Chat with your Documents  
**Application Name:** DocuMind  
**Repository:** https://github.com/manognakundam/DocuMind

