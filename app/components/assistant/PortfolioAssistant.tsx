"use client";

import { m } from "framer-motion";
import { Send, X } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type AssistantAction = {
  label: string;
  href: string;
  external?: boolean;
  download?: boolean;
};

type AssistantMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
  actions?: AssistantAction[];
};

type AssistantAnswer = Pick<AssistantMessage, "content" | "actions">;

type AssistantApiResponse = {
  answer?: unknown;
  actions?: unknown;
};

const MAX_CLIENT_QUESTION_LENGTH = 600;
const SAFE_INTERNAL_ACTION_PREFIXES = ["/cv/", "/certificates/", "/projects/", "/writing/"];
const SAFE_EXTERNAL_ACTION_HOSTS = new Set([
  "github.com",
  "www.github.com",
  "linkedin.com",
  "www.linkedin.com",
  "wa.me",
]);

const quickPrompts = [
  "What did Nicholas build for LioJastip?",
  "How does he use agentic coding?",
  "Explain his tech stack",
  "How can I contact Nicholas?",
];

const unavailableAnswer: AssistantAnswer = {
  content:
    "Sorry, the chat cannot answer right now. Please try again shortly, or contact Nicholas from the contact section.",
};

const initialMessages: AssistantMessage[] = [
  {
    id: "assistant-welcome",
    role: "assistant",
    content:
      "Ask me about Nicholas' experience, projects, tech stack, CV or contact details. Indonesian questions are welcome too.",
  },
];

function createMessageId(role: AssistantMessage["role"]) {
  return `${role}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function isSafeActionHref(href: string) {
  if (href.startsWith("/")) {
    return SAFE_INTERNAL_ACTION_PREFIXES.some((prefix) => href.startsWith(prefix));
  }

  try {
    const url = new URL(href);

    return url.protocol === "https:" && SAFE_EXTERNAL_ACTION_HOSTS.has(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function isAssistantAction(value: unknown): value is AssistantAction {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const action = value as Record<string, unknown>;

  return (
    typeof action.label === "string" &&
    action.label.length > 0 &&
    action.label.length <= 48 &&
    typeof action.href === "string" &&
    action.href.length <= 240 &&
    isSafeActionHref(action.href) &&
    (typeof action.external === "boolean" || action.external === undefined) &&
    (typeof action.download === "boolean" || action.download === undefined)
  );
}

async function requestAssistantAnswer(question: string, history: AssistantMessage[]): Promise<AssistantAnswer> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch("/api/assistant", {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: question.slice(0, MAX_CLIENT_QUESTION_LENGTH),
        history: history.slice(-6).map((message) => ({
          role: message.role,
          content: message.content.slice(0, 700),
        })),
      }),
    });

    if (!response.ok) {
      return unavailableAnswer;
    }

    const data = (await response.json()) as AssistantApiResponse;

    if (typeof data.answer !== "string" || !data.answer.trim()) {
      return unavailableAnswer;
    }

    return {
      content: data.answer.trim(),
      actions: Array.isArray(data.actions) ? data.actions.filter(isAssistantAction) : undefined,
    };
  } catch {
    return unavailableAnswer;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export default function PortfolioAssistant({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>(initialMessages);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "end" });
  }, [messages, isThinking]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const askQuestion = async (question: string) => {
    const cleanQuestion = question.replace(/\s+/g, " ").trim().slice(0, MAX_CLIENT_QUESTION_LENGTH);

    if (!cleanQuestion || isThinking) {
      return;
    }

    const previousMessages = messages;

    setMessages((current) => [...current, { id: createMessageId("user"), role: "user", content: cleanQuestion }]);
    setInput("");
    setIsThinking(true);

    const answer = await requestAssistantAnswer(cleanQuestion, previousMessages);

    setMessages((current) => [...current, { id: createMessageId("assistant"), role: "assistant", ...answer }]);
    setIsThinking(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void askQuestion(input);
  };

  return (
    <m.aside
      aria-label="Ask me assistant"
      className="fixed inset-x-3 bottom-3 z-50 flex max-h-[min(640px,calc(100dvh-24px))] flex-col overflow-hidden rounded-[10px] border border-border bg-card shadow-2xl shadow-black/30 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[400px]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <div>
          <p className="font-display text-base font-bold">Ask me</p>
          <p className="text-xs text-muted-foreground">Portfolio Q&amp;A, English or Indonesian</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="inline-flex size-11 items-center justify-center rounded-[6px] text-muted-foreground hover:text-foreground"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border px-4 py-3">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isThinking}
            onClick={() => void askQuestion(prompt)}
            className="rounded-[6px] border border-border px-2.5 py-1.5 text-left text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.map((message) => (
          <div key={message.id} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[85%] space-y-2 rounded-[10px] px-3.5 py-2.5 text-sm leading-6",
                message.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground",
              )}
            >
              {message.content.split("\n").map((line, index) => (
                <p key={`${message.id}-${index}`}>{line}</p>
              ))}
              {message.actions?.length ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {message.actions.map((action) => (
                    <a
                      key={`${message.id}-${action.label}`}
                      href={action.href}
                      target={action.external ? "_blank" : undefined}
                      rel={action.external ? "noreferrer" : undefined}
                      download={action.download}
                      className="rounded-[6px] border border-border px-2.5 py-1.5 text-xs font-medium text-primary hover:border-primary"
                    >
                      {action.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ))}
        {isThinking ? (
          <div className="flex justify-start">
            <div
              className="flex gap-1 rounded-[10px] border border-border bg-background px-3.5 py-3"
              role="status"
              aria-label="Assistant is typing"
            >
              <span className="typing-dot size-1.5 rounded-full bg-muted-foreground" />
              <span className="typing-dot size-1.5 rounded-full bg-muted-foreground [animation-delay:150ms]" />
              <span className="typing-dot size-1.5 rounded-full bg-muted-foreground [animation-delay:300ms]" />
            </div>
          </div>
        ) : null}
        <div ref={messagesEndRef} />
      </div>

      <form className="flex items-center gap-2 border-t border-border p-3" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="assistant-question">
          Your question
        </label>
        <input
          id="assistant-question"
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          maxLength={MAX_CLIENT_QUESTION_LENGTH}
          placeholder="Ask about Nicholas"
          disabled={isThinking}
          className="h-11 min-w-0 flex-1 rounded-[6px] border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary"
        />
        <button
          type="submit"
          aria-label="Send question"
          disabled={!input.trim() || isThinking}
          className="inline-flex size-11 items-center justify-center rounded-[6px] bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
        >
          <Send className="size-4" aria-hidden="true" />
        </button>
      </form>
    </m.aside>
  );
}
