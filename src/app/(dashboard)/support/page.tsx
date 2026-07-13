"use client";

import { useState } from "react";
import { Send, MessageCircle, LifeBuoy, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { myTickets } from "@/data/mock-support-tickets";
import { formatDate } from "@/lib/utils";

const STATUS_VARIANT = {
  open: "warning",
  in_progress: "info",
  resolved: "success",
  closed: "default",
} as const;

type ChatMessage = { from: "agent" | "customer"; text: string };

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    from: "agent",
    text: "Hi! I'm Nova, your Zera Bank support assistant. How can I help today?",
  },
];

export default function SupportPage() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");

  function send() {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { from: "customer", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: "agent",
          text: "Thanks for the details — a support specialist will follow up shortly via this chat.",
        },
      ]);
    }, 700);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-primary">
          Support
        </h1>
        <p className="text-sm text-text-muted">Get help from our team, 24/7.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="flex flex-col lg:col-span-2">
          <CardContent className="flex h-[480px] flex-col p-0">
            <div className="flex items-center gap-2 border-b border-[var(--color-border)] p-4">
              <MessageCircle className="size-4 text-secondary" />
              <span className="font-bold text-primary">Live Chat</span>
              <Badge variant="success" className="ml-auto" dot>
                Online
              </Badge>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.from === "customer" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs rounded-[var(--radius-md)] px-4 py-2.5 text-sm ${
                      m.from === "customer"
                        ? "bg-secondary text-white"
                        : "bg-bg-muted text-primary"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 border-t border-[var(--color-border)] p-4">
              <Input
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
              />
              <Button onClick={send} aria-label="Send message">
                <Send className="size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardContent className="p-5">
              <h3 className="flex items-center gap-2 font-bold text-primary">
                <LifeBuoy className="size-4" /> Help Center
              </h3>
              <p className="mt-1 text-sm text-text-muted">
                Browse common questions and guides.
              </p>
              <a
                href="/faq"
                className="mt-3 flex items-center gap-1 text-sm font-semibold text-secondary hover:underline"
              >
                Visit Help Center <ChevronRight className="size-3.5" />
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <h3 className="font-bold text-primary">Your Tickets</h3>
              <div className="mt-3 space-y-3">
                {myTickets.slice(0, 4).map((t) => (
                  <div
                    key={t.id}
                    className="flex items-start justify-between gap-2 border-b border-[var(--color-border)] pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        {t.subject}
                      </p>
                      <p className="text-xs text-text-subtle">
                        {formatDate(t.createdAt)}
                      </p>
                    </div>
                    <Badge variant={STATUS_VARIANT[t.status]}>
                      {t.status.replace("_", " ")}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
