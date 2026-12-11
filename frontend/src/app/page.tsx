
"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const API_URL = "http://localhost:5000";

type User = {
  id: number;
  email: string;
};

type DocumentItem = {
  id: string;
  filename: string;
  pages: number;
  totalChunks: number;
  createdAt: string;
};

type Source = {
  filename: string;
  page: number;
  text: string;
};

export default function Home() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<Source[]>([]);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function apiRequest(url: string, options: RequestInit = {}) {
    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      credentials: "include",
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    return data;
  }

  async function loadDocuments() {
    const data = await apiRequest("/api/documents");
    setDocuments(data.documents || []);
  }

  // Check whether the user is already logged in.
  useEffect(() => {
    async function checkSession() {
      try {
        const data = await apiRequest("/api/auth/me");
        setUser(data.user);
        await loadDocuments();
      } catch {
        setUser(null);
      } finally {
        setPageLoading(false);
      }
    }

    checkSession();
  }, []);

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setMessage("");
    setAuthLoading(true);

    try {
      const endpoint =
        authMode === "signup"
          ? "/api/auth/signup"
          : "/api/auth/login";

      const data = await apiRequest(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      setUser(data.user);
      setPassword("");
      setMessage(
        authMode === "signup"
          ? "Your account has been created successfully."
          : "Welcome back!"
      );

      await loadDocuments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Authentication failed."
      );
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await apiRequest("/api/auth/logout", {
        method: "POST",
      });
    } catch {
      // Clear the local session view even if the request fails.
    }

    setUser(null);
    setDocuments([]);
    setFile(null);
    setQuestion("");
    setAnswer("");
    setSources([]);
    setMessage("");
    setError("");
  }

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    setUploading(true);
    setError("");
    setMessage("");
    setAnswer("");
    setSources([]);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const data = await apiRequest("/api/upload", {
        method: "POST",
        body: formData,
      });

      setMessage(
        data.replacedPreviousVersion
          ? `${data.filename} was uploaded. Its previous version was replaced.`
          : `${data.filename} was uploaded and processed successfully.`
      );

      setFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      await loadDocuments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "PDF upload failed."
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(documentId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await apiRequest(`/api/documents/${documentId}`, {
        method: "DELETE",
      });

      setMessage("Document deleted successfully.");
      await loadDocuments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete document."
      );
    }
  }

  async function handleAskQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!question.trim()) {
      setError("Please enter a question.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    setAnswer("");
    setSources([]);

    try {
      const data = await apiRequest("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question.trim(),
        }),
      });

      setAnswer(data.answer || "No answer was returned.");
      setSources(data.sources || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not get an answer."
      );
    } finally {
      setLoading(false);
    }
  }

  if (pageLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading your workspace...</p>
      </main>
    );
  }

  // ---------------- LOGIN / SIGNUP SCREEN ----------------

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5 py-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white">
              D
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Chat With Your Documents
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Upload PDFs and get answers from your documents.
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setAuthMode("login");
                setError("");
                setMessage("");
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold ${
                authMode === "login"
                  ? "bg-white text-blue-700 shadow"
                  : "text-slate-500"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMode("signup");
                setError("");
                setMessage("");
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold ${
                authMode === "signup"
                  ? "bg-white text-blue-700 shadow"
                  : "text-slate-500"
              }`}
            >
              Sign up
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email address
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {authLoading
                ? "Please wait..."
                : authMode === "signup"
                  ? "Create account"
                  : "Login to your workspace"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            Your documents are stored separately under your account.
          </p>
        </div>
      </main>
    );
  }

  // ---------------- MAIN DASHBOARD ----------------

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
              D
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Chat With Your Documents
              </h1>
              <p className="text-xs text-slate-500">
                Your personal document assistant
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {user.email}
              </p>
              <p className="text-xs text-slate-500">Signed in</p>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <section className="mb-8 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-7 text-white shadow-lg">
          <p className="mb-2 text-sm font-medium text-blue-100">
            YOUR AI DOCUMENT WORKSPACE
          </p>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Understand your PDFs with AI.
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
            Upload your documents, ask questions in natural language,
            and receive answers grounded in the content of your files.
          </p>
        </section>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {message}
          </div>
        )}

        <div className="mb-7 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Uploaded documents</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {documents.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total pages</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {documents.reduce((sum, doc) => sum + doc.pages, 0)}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Indexed text chunks</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {documents.reduce((sum, doc) => sum + doc.totalChunks, 0)}
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* UPLOAD DOCUMENT */}

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h3 className="text-xl font-bold text-slate-900">
                Upload your document
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Add a PDF to your personal document library.
              </p>
            </div>

            <form onSubmit={handleUpload}>
              <div className="rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-7 text-center">
                <div className="mb-3 text-4xl">📄</div>

                <p className="mb-2 font-semibold text-slate-800">
                  Choose a PDF file
                </p>

                <p className="mb-5 text-xs text-slate-500">
                  Maximum file size: 10 MB
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={(event) => {
                    setFile(event.target.files?.[0] || null);
                    setError("");
                  }}
                  className="mx-auto block w-full max-w-xs text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-blue-700"
                />

                {file && (
                  <p className="mt-4 break-all text-sm font-medium text-blue-700">
                    Selected: {file.name}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={!file || uploading}
                className="mt-5 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploading ? "Processing PDF..." : "Upload PDF"}
              </button>
            </form>

            <p className="mt-3 text-xs leading-5 text-slate-400">
              Uploading a PDF with the same filename replaces its previous
              version in your account.
            </p>
          </section>

          {/* DOCUMENT LIBRARY */}

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Your documents
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Manage your uploaded files.
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                {documents.length} files
              </span>
            </div>

            {documents.length === 0 ? (
              <div className="flex min-h-48 flex-col items-center justify-center rounded-xl bg-slate-50 p-6 text-center">
                <div className="mb-3 text-4xl">📁</div>
                <p className="font-semibold text-slate-700">
                  No documents yet
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Upload your first PDF to get started.
                </p>
              </div>
            ) : (
              <div className="max-h-80 space-y-3 overflow-y-auto">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-xl">
                        📕
                      </div>

                      <div className="min-w-0">
                        <p className="break-all text-sm font-semibold text-slate-800">
                          {doc.filename}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {doc.pages} pages · {doc.totalChunks} text chunks
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* ASK DOCUMENT */}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h3 className="text-xl font-bold text-slate-900">
              Ask your documents
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Ask a question and get an answer based on your uploaded PDFs.
            </p>
          </div>

          <form onSubmit={handleAskQuestion}>
            <textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="For example: What are the main points discussed in this document?"
              rows={4}
              className="w-full resize-y rounded-xl border border-slate-300 p-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                {documents.length === 0
                  ? "Upload a PDF before asking questions."
                  : "Answers are generated using your uploaded documents."}
              </p>

              <button
                type="submit"
                disabled={loading || documents.length === 0}
                className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Finding your answer..." : "Ask question"}
              </button>
            </div>
          </form>

          {loading && (
            <div className="mt-6 rounded-xl bg-blue-50 p-5 text-sm text-blue-700">
              Searching your documents and generating an answer...
            </div>
          )}

          {answer && (
            <div className="mt-7">
              <div className="mb-3 flex items-center gap-2">
                <span className="text-xl">✨</span>
                <h4 className="text-lg font-bold text-slate-900">
                  AI-generated answer
                </h4>
              </div>

              <div className="whitespace-pre-wrap rounded-xl border border-blue-100 bg-blue-50/60 p-5 text-sm leading-7 text-slate-800">
                {answer}
              </div>
            </div>
          )}

          {sources.length > 0 && (
            <div className="mt-7">
              <h4 className="mb-3 font-bold text-slate-900">
                Sources used
              </h4>

              <div className="space-y-3">
                {sources.map((source, index) => (
                  <div
                    key={`${source.filename}-${source.page}-${index}`}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-blue-700">
                        {source.filename}
                      </p>

                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                        Page {source.page}
                      </span>
                    </div>

                    <p className="text-sm leading-6 text-slate-600">
                      {source.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <footer className="py-8 text-center text-xs text-slate-400">
          Chat With Your Documents · AI-powered document question answering
        </footer>
      </div>
    </main>
  );
}
