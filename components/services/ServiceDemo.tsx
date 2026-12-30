"use client";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { studioProject } from "@/lib/projects";
import type { Service } from "@/lib/services";
import { ProjectViewer } from "@/components/portfolio/ProjectViewer";

const answers = [
  {
    question: "How long does a site take?",
    answer:
      "Allow about two weeks for a small site or two to four for a larger business site. We’ll confirm dates after we see the scope.",
    link: "Compare packages",
    url: "/pricing",
  },
  {
    question: "Can I update my own site?",
    answer:
      "Yes. We can include an editor for text and photos and walk you through it at handoff. It’s an option with Growth and Pro.",
    link: "Ask about an editor",
    url: "/contact?plan=Growth&needs=editor",
  },
  {
    question: "What should I bring to a call?",
    answer:
      "A link to your current site, a few examples of your work and the questions your customers ask most. We’ll use them to sketch out the pages.",
    link: "Request a call",
    url: "/contact?request=call",
  },
];

function ChatDemo() {
  const [choice, setChoice] = useState<number | null>(null);
  const answer = choice === null ? null : answers[choice];
  return (
    <div className="chat-demo">
      <div className="chat-title">
        <span>Sample conversation</span>
        <button
          type="button"
          disabled={!answer}
          aria-label="Reset sample conversation"
          onClick={() => setChoice(null)}
        >
          <RotateCcw size={17} aria-hidden />
          Reset
        </button>
      </div>
      <div className="chat-body">
        <div className="chat-greeting">
          <Image
            src="/zeconic-mark.webp"
            alt=""
            width={52}
            height={52}
            sizes="52px"
          />
          <div>
            <p>Zeconic assistant</p>
            <p>What would you like to know?</p>
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          {answer && (
            <div key={choice} className="chat-answer demo-change">
              <p>{answer.question}</p>
              <p>{answer.answer}</p>
              <Link className="text-link" href={answer.url}>
                {answer.link}
                <ArrowUpRight size={16} aria-hidden />
              </Link>
            </div>
          )}
        </div>
        <div className="chat-prompts">
          {answers.map((item, i) => (
            <button
              type="button"
              key={item.question}
              aria-pressed={i === choice}
              onClick={() => setChoice(i)}
            >
              {item.question} <ArrowUpRight size={16} aria-hidden />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const posts = [
  { text: "Meet Zeconic Web Solutions.", title: "Introduce the business" },
  { text: "Your website, in your hands.", title: "Show a service" },
  { text: "What should we build together?", title: "Invite an inquiry" },
];

function SocialDemo() {
  const [post, setPost] = useState(0);
  return (
    <div className="social-demo">
      <div
        className="post-art demo-change"
        key={post}
        data-post={post}
        aria-live="polite"
      >
        <Image
          src="/zeconic-logo.png"
          width={980}
          height={205}
          sizes="144px"
          className="post-brand"
          alt="Zeconic Web Solutions"
        />
        <strong>{posts[post].text}</strong>
        <Image
          src="/zeconic-mark.webp"
          width={440}
          height={440}
          sizes="(max-width: 460px) 80vw, 380px"
          quality={85}
          alt=""
          className="post-mark"
        />
        <span>websolutions.zeconic.com</span>
      </div>
      <div className="post-tools">
        <div>
          <span>
            Sample post {post + 1} of {posts.length}
          </span>
          <p>{posts[post].title}</p>
        </div>
        <button
          type="button"
          aria-label="Previous sample post"
          className="icon-control"
          onClick={() => setPost((post + posts.length - 1) % posts.length)}
        >
          <ArrowLeft size={18} aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Next sample post"
          className="icon-control"
          onClick={() => setPost((post + 1) % posts.length)}
        >
          <ArrowRight size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}

export function ServiceDemo({
  type,
  priority = false,
}: {
  type: Service["projectType"];
  priority?: boolean;
}) {
  if (type === "website")
    return <ProjectViewer project={studioProject} priority={priority} />;
  if (type === "ai-chatbot") return <ChatDemo />;
  return <SocialDemo />;
}
