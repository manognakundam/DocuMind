# DocuMind – Chat With Your Documents

**DocuMind** is an AI-powered document question-answering application that allows users to upload PDF documents and interact with their content using natural language.

It uses **Retrieval-Augmented Generation (RAG)** to retrieve relevant information from uploaded documents and generate context-aware answers with source references.

## Features

- **User Authentication:** User signup, login and logout.
- **PDF Upload:** Upload and manage PDF documents.
- **AI-Powered Chat:** Ask questions about uploaded documents in natural language.
- **RAG Pipeline:** Retrieves relevant document content before generating answers.
- **Source References:** Displays document sources supporting generated answers.
- **Document Management:** View and delete uploaded documents.
- **User-Based Access:** Documents are associated with individual user accounts.
- **Local AI Integration:** Uses Ollama to run language and embedding models locally.

## Tech Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js, TypeScript |
| Database | SQLite |
| PDF Processing | pdf-parse |
| Language Model | Qwen 2.5 (3B) |
| Embedding Model | Nomic Embed Text |
| AI Runtime | Ollama |

## How It Works

DocuMind follows a Retrieval-Augmented Generation workflow.

1. **Document Upload:** The user uploads a PDF document.
2. **Text Extraction:** Text is extracted from the uploaded PDF.
3. **Text Chunking:** Extracted text is divided into smaller chunks.
4. **Embedding Generation:** Text chunks are converted into vector embeddings.
5. **Storage:** Document information and processed content are stored.
6. **User Query:** The user asks a question related to the uploaded document.
7. **Retrieval:** Relevant document chunks are retrieved based on the question.
8. **Answer Generation:** Retrieved context is provided to the language model.
9. **Response:** The model generates an answer using the retrieved information and provides source references.

## Project Structure

```text
DocuMind/
│
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── page.tsx
│   │       └── layout.tsx
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── src/
│   │   └── server.ts
│   ├── data/
│   ├── package.json
│   └── ...
│── AI_USAGE.md
└── README.md

```

## Prerequisites

Install the following before running the application:

- Node.js and npm
- Ollama

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/manognakundam/DocuMind.git
cd DocuMind
```

### 2. Set Up Ollama

Install Ollama and download the required models:

```bash
ollama pull qwen2.5:3b
ollama pull nomic-embed-text
```

Make sure Ollama is running locally.

### 3. Configure the Backend

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
JWT_SECRET=your-long-random-secret
OLLAMA_URL=http://localhost:11434
CHAT_MODEL=qwen2.5:3b
EMBEDDING_MODEL=nomic-embed-text
```

Use a strong random secret for JWT_SECRET. Never commit the `.env` file.

### 4. Start the Backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 5. Configure and Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown in the terminal, usually:

`http://localhost:3000`

## Usage

1. Register a new account.
2. Log in to access the dashboard.
3. Upload a PDF document.
4. Wait for document processing.
5. Ask questions related to the uploaded document.
6. View the AI-generated answer and its source references.
7. View or delete uploaded documents.

## Design Decisions

- **Retrieval-Augmented Generation:** Grounds answers in retrieved document content rather than relying only on the model's general knowledge.
- **Local AI Models:** Ollama enables local execution of language and embedding models.
- **SQLite Database:** Provides lightweight persistent storage.
- **User-Based Document Association:** Helps keep document access separated between accounts.
- **Chunk-Based Retrieval:** Retrieves relevant portions of documents instead of passing entire documents to the language model.

## Limitations

- The current application focuses on PDF documents.
- Complex PDF layouts and tables may not always be extracted accurately.
- Answer quality depends on document quality, retrieval relevance and language model capabilities.
- Local Ollama models require sufficient system resources.
- The application has not yet been validated as a production deployment.

## Future Enhancements

- Support for DOCX and additional document formats.
- Improved PDF table extraction.
- Streaming AI responses.
- More advanced vector search and retrieval.
- Cloud deployment and scalable document storage.
- Enhanced authentication and production security.

## Security Considerations

- Authentication is required for user-specific functionality.
- Documents are associated with user accounts.
- Sensitive configuration is stored in environment variables.
- Production deployment should include HTTPS, secure file validation, rate limiting, robust access controls and secure secret management.

## AI Usage

AI assistance was used during development for debugging, implementation guidance and understanding RAG concepts.

The language model generates responses based on retrieved document context. AI-generated answers may occasionally be inaccurate or incomplete, so source references should be checked when verifying important information.

## Project Information

- **Project Name:** DocuMind
- **Assignment Title:** Chat With Your Documents
- **Category:** AI / Full-Stack Development
- **Core Concept:** Retrieval-Augmented Generation (RAG)

# Technical Decisions and Trade-offs

## 1. Technical Decisions

- **Next.js and TypeScript:** Chosen to build a structured, type-safe frontend.
- **Express.js:** Used to handle backend APIs, authentication, document uploads and chat requests.
- **SQLite:** Selected because it is lightweight, simple to configure and suitable for this project's scope.
- **Ollama:** Allows language and embedding models to run locally without depending on a paid external AI API.
- **Retrieval-Augmented Generation (RAG):** Selected to make answers depend on relevant uploaded document content rather than only the model's general knowledge.

## 2. Trade-offs

- Local AI models offer greater control over data and avoid external model API costs, but require local computing resources and may respond more slowly.
- SQLite simplifies database setup and management, but may not be the best choice for a large-scale application with many concurrent users.
- Supporting PDF files keeps the initial implementation focused, but limits the types of documents users can upload.
- Chunk-based retrieval helps locate relevant information, but the quality of answers depends on text extraction, chunking and retrieval accuracy.

## 3. What I Chose Not to Build

The project focuses on demonstrating the core document question-answering workflow. The following features were left out of the initial scope:

- DOCX and other document format support.
- OCR for scanned PDFs.
- Advanced extraction of complex PDF tables and layouts.
- Cloud-based AI model hosting.
- Real-time streaming responses.
- Large-scale distributed document storage.

These features were excluded to prioritize the core RAG workflow, document management and user interaction within the available development time.

## 4. Biggest Product Risks

1. **Incorrect AI answers:** The language model may generate inaccurate information or responses that are not fully supported by retrieved context.
2. **PDF extraction quality:** Tables, scanned pages and complex layouts may not be extracted accurately.
3. **Retrieval accuracy:** Relevant information may not always be retrieved, leading to incomplete answers.
4. **Data privacy:** Incorrect access control could expose one user's documents to another user. User isolation needs dedicated testing.
5. **Performance:** Local language and embedding models may require significant memory and processing resources.
6. **Production readiness:** Additional security measures, monitoring, backups and scalable infrastructure would be needed before production deployment.

## 5. Future Improvements

- Improve document retrieval and answer evaluation.
- Add support for scanned PDFs and additional file formats.
- Improve table extraction.
- Introduce scalable database and storage solutions.
- Strengthen authentication and document access controls.
- Deploy the application using production-ready infrastructure.
---

**DocuMind – Making your documents conversational.**
