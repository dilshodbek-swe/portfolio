import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import emailjs from "emailjs-com";
import { EMAILJS } from "@/config/env";

const Contact = () => {
  const formRef = useRef(null); 
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { ok: boolean, text: string }

  const sendEmail = (e) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);
    setStatus(null);

    emailjs
      .sendForm(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        formRef.current,
        EMAILJS.publicKey
      )
      .then(() => {
        setStatus({ ok: true, text: "Message sent successfully!" });
        formRef.current?.reset();
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setStatus({ ok: false, text: "Failed to send message. Please try again later." });
      })
      .finally(() => setSending(false));
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center px-4 py-20 bg-black">
      {/* Background pattern */}
      <div
        className={cn(
          "absolute inset-0 z-0",
          "[background-size:20px_20px]",
          "[background-image:radial-gradient(#404040_1px,transparent_1px)]"
        )}
      />

      {/* Radial mask overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />

      {/* Content */}
      <div className="relative z-20 max-w-xl w-full text-center">
        <h1 className="bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text text-5xl sm:text-7xl font-extrabold text-transparent">
          Connect with Me
        </h1>
        <p className="mt-4 text-neutral-400 text-lg">Let’s chat — drop a message!</p>

        <form ref={formRef} onSubmit={sendEmail} className="mt-10 space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            required
            className="w-full rounded-md bg-black/40 px-4 py-2 text-white placeholder-neutral-400 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-white/20"
          />
          <input
            type="email"
            name="email"
            placeholder="Email (must be Gmail)"
            required
            pattern="^[a-zA-Z0-9._%+-]+@gmail\.com$"
            className="w-full rounded-md bg-black/40 px-4 py-2 text-white placeholder-neutral-400 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-white/20"
          />
          <textarea
            name="message"
            placeholder="Message"
            required
            rows={4}
            className="w-full rounded-md bg-black/40 px-4 py-2 text-white placeholder-neutral-400 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-white/20"
          />

          <div className="mt-6 flex justify-center">
            <HoverBorderGradient
              containerClassName="rounded-full"
              as="button"
              type="submit"
              disabled={sending}
              className="bg-black text-white flex items-center space-x-2 px-6 py-2 font-semibold disabled:opacity-60"
            >
              <span>{sending ? "Sending..." : "Send Message"}</span>
            </HoverBorderGradient>
          </div>

          {status && (
            <p role="status" className={`mt-4 text-sm ${status.ok ? "text-green-400" : "text-red-400"}`}>
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;