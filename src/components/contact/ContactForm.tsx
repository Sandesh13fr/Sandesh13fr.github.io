"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, Mail } from "lucide-react";
import Return from "@/components/ui/Return";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const validate = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};

    if (!formData.name.trim()) newErrors.name = "name is required";
    if (!formData.message.trim())
      newErrors.message = "message cannot be empty";

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "please enter a valid email address";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("failed");

      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
    } catch {
      setSubmitError(
        "message could not be sent. please try again or email me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground flex flex-col items-center justify-center px-4 py-12">
      <Return href="/" label="return" className="mb-10" />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-lg flex flex-col gap-6"
      >
        <h1 className="sr-only">Contact Sandesh Dawkhar</h1>

        <BotMessage delay={0.05}>
          hello. i&apos;m listening. who is this?
        </BotMessage>

        <div className="w-full flex flex-col items-end">
          <UserMessage delay={0.12}>
            <Input
              type="text"
              aria-label="Your name"
              placeholder="your name ..."
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              className="h-auto w-full border-none bg-transparent px-0 py-0 text-end text-base shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/50"
              autoComplete="name"
              disabled={isSuccess}
            />
          </UserMessage>
          {errors.name && (
            <motion.span
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-400 mt-1 me-2 font-mono"
            >
              * {errors.name}
            </motion.span>
          )}
        </div>

        <BotMessage delay={0.2}>where should i send my reply?</BotMessage>

        <div className="w-full flex flex-col items-end">
          <UserMessage delay={0.28}>
            <div className="flex items-center justify-end gap-3 w-full">
              <Input
                type="email"
                aria-label="Your email address (optional)"
                placeholder="email (optional) ..."
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                className="h-auto w-full border-none bg-transparent px-0 py-0 text-end text-base shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/50"
                autoComplete="email"
                disabled={isSuccess}
              />
              <Mail
                className="w-4 h-4 text-muted-foreground/50 shrink-0"
                aria-hidden="true"
              />
            </div>
          </UserMessage>
          {errors.email && (
            <motion.span
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-400 mt-1 me-2 font-mono"
            >
              * {errors.email}
            </motion.span>
          )}
        </div>

        <BotMessage delay={0.35}>alright. what&apos;s on your mind?</BotMessage>

        <div className="w-full flex flex-col items-end">
          <UserMessage delay={0.42} className="min-h-[120px]">
            <textarea
              aria-label="Your message"
              placeholder="write your query ..."
              value={formData.message}
              onChange={(e) => {
                setFormData({ ...formData, message: e.target.value });
                if (errors.message)
                  setErrors({ ...errors, message: undefined });
              }}
              className="w-full h-full bg-transparent border-none outline-none text-end resize-none placeholder:text-muted-foreground/50 py-1 text-base font-medium leading-relaxed"
              disabled={isSuccess}
            />
          </UserMessage>
          {errors.message && (
            <motion.span
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-400 mt-1 me-2 font-mono"
            >
              * {errors.message}
            </motion.span>
          )}
        </div>

        <AnimatePresence mode="wait">
          {isSuccess ? (
            <BotMessage delay={0} key="success-msg">
              <span className="text-emerald-400">
                message received. i&apos;ll get back to you soon.
              </span>
            </BotMessage>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ delay: 0.5, duration: 0.2, ease: "easeOut" }}
              className="flex justify-end mt-2"
              key="submit-btn"
            >
              <Button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl rounded-tr-sm h-12 px-7 text-base shadow-md gap-3 group"
              >
                {isSubmitting ? (
                  <>
                    <span>sending</span>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span>send message</span>
                    <Send
                      className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                      aria-hidden="true"
                    />
                  </>
                )}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {submitError && (
            <motion.p
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-end text-xs font-mono text-red-400"
            >
              {submitError}{" "}
              <a
                href="mailto:sandeshdawkhar13@gmail.com"
                className="underline underline-offset-4 hover:text-red-300"
              >
                send an email
              </a>
            </motion.p>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}

function BotMessage({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.25, ease: "easeOut" }}
      className="flex items-end gap-3 self-start max-w-[90%]"
    >
      <div className="w-11 h-11 shrink-0">
        <Image
          src="/avatar/avatar.png"
          alt="Sandesh avatar"
          width={44}
          height={44}
          className="object-contain w-full h-full drop-shadow-sm"
        />
      </div>
      <div className="bg-card/60 border border-border/60 px-5 py-3.5 rounded-xl rounded-bl-none text-base text-foreground/90 shadow-sm leading-relaxed">
        {children}
      </div>
    </motion.div>
  );
}

function UserMessage({
  children,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.25, ease: "easeOut" }}
      className="self-end max-w-[90%] w-full flex justify-end"
    >
      <div
        className={`
        bg-primary/5 border border-primary/15
        px-5 py-3.5 rounded-xl rounded-br-none
        text-base text-foreground shadow-sm w-full
        focus-within:bg-primary/10 focus-within:border-primary/30 transition-colors duration-150
        ${className}
      `}
      >
        {children}
      </div>
    </motion.div>
  );
}
