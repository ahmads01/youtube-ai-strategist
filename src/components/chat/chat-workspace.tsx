"use client";

import { useState, type FormEvent } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Explain how AI agents work",
  "Create a video about learning Python",
  "How to start a YouTube channel in 2027",
  "Compare ChatGPT and Gemini",
];

export default function ChatWorkspace() {
  const [idea, setIdea] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStarted, setIsStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const trimmedIdea = idea.trim();

  if (!trimmedIdea || isLoading) return;

  setMessages((current) => [
    ...current,
    { role: "user", content: trimmedIdea },
  ]);

  setIdea("");
  setIsStarted(true);
  setIsLoading(true);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: trimmedIdea }),
    });

    const data: { reply?: string; error?: string } =
      await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to generate a response.");
    }

    setMessages((current) => [
      ...current,
      {
        role: "assistant",
        content: data.reply || "No response received from AI.",
      },
    ]);
  } catch (error) {
    console.error("Chat request failed:", error);

    setMessages((current) => [
      ...current,
      {
        role: "assistant",
        content:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      },
    ]);
  } finally {
    setIsLoading(false);
  }
}

  function handleSuggestion(suggestion: string) {
    setIdea(suggestion);
  }

  return (
    <main className="min-h-[calc(100vh-73px)] bg-[#f8f9fc] px-4 py-8 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-137px)] max-w-5xl flex-col">
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            AI-powered YouTube content creation
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Your next video starts here.
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Share your video idea. Turn it into a complete YouTube content
            package with strategy, titles, thumbnails, scripts, and SEO.
          </p>
        </div>

        {!isStarted ? (
          <div className="flex flex-1 flex-col justify-center">
            <div className="mb-5 text-center">
              <h2 className="text-lg font-semibold text-gray-900">
                What do you want to create today?
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Start with a topic, rough idea, or question.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm"
            >
              <textarea
                value={idea}
                onChange={(event) => setIdea(event.target.value)}
                placeholder="Example: I want to make a YouTube video explaining how AI agents work for beginners..."
                rows={4}
                className="w-full resize-none bg-transparent px-3 py-2 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />

              <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                <span className="px-2 text-xs text-gray-400">
                  Describe your video idea
                </span>

                <button
                  type="submit"
                  disabled={!idea.trim()}
                  className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Start creating →
                </button>
              </div>
            </form>

            <div className="mt-6">
              <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-gray-400">
                Need inspiration?
              </p>

              <div className="flex flex-wrap justify-center gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => handleSuggestion(suggestion)}
                    className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs text-gray-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col">
            <div className="flex-1 space-y-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
                {messages.map((message, index) => (
                    <div
                        key={`${message.role}-${index}`}
                        className={
                        message.role === "user"
                            ? "ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-violet-600 px-4 py-3 text-sm text-white"
                            : "max-w-[85%] rounded-2xl rounded-bl-md bg-gray-100 px-4 py-3 text-sm text-gray-700"
                        }
                    >
                        {message.content}
                    </div>
                ))}

                {isLoading && (
                    <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-gray-100 px-4 py-3 text-sm text-gray-500">
                        AI is analysing your video idea...
                    </div>
                )}
              <div className="rounded-xl border border-dashed border-violet-200 bg-violet-50/60 p-5">
                <p className="text-sm font-semibold text-gray-900">
                  Your content package will appear here
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  The next stage is connecting the AI engine. It will analyse
                  your idea and generate a video strategy, title options,
                  thumbnail concepts, a complete script, and SEO materials.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Strategy", "Titles", "Thumbnail", "Script", "SEO"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-violet-100 bg-white px-3 py-1.5 text-xs font-medium text-violet-700"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-4 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm"
            >
              <textarea
                value={idea}
                onChange={(event) => setIdea(event.target.value)}
                placeholder="Add more details or describe another video idea..."
                rows={2}
                className="w-full resize-none bg-transparent px-3 py-2 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />

              <div className="flex justify-end border-t border-gray-100 pt-3">
                <button
                  type="submit"
                  disabled={!idea.trim() || isLoading}
                  className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                {isLoading ? "Generating..." : "Start creating →"} 
               </button>
              </div>
            </form>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-gray-400">
          YouTube AI Strategist · Your creative assistant
        </p>
      </div>
    </main>
  );
}