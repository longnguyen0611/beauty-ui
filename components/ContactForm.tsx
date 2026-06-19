"use client";

import { useEffect, useState } from "react";

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

function randomCaptcha() {
  const a = 5 + Math.floor(Math.random() * 5);
  const b = 1 + Math.floor(Math.random() * 4);
  return { a, b, answer: a - b };
}

export default function ContactForm() {
  const [captcha, setCaptcha] = useState({ a: 8, b: 4, answer: 4 });
  const [captchaInput, setCaptchaInput] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  useEffect(() => {
    setCaptcha(randomCaptcha());
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (Number(captchaInput) !== captcha.answer) {
      setStatus("error");
      return;
    }
    setStatus("success");
    e.currentTarget.reset();
    setCaptchaInput("");
    setCaptcha(randomCaptcha());
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
      <h3 className="font-display text-lg font-bold text-gold">Contact Form</h3>

      <input
        type="text"
        name="name"
        placeholder="Name"
        required
        className="border border-zinc-300 px-4 py-3 text-sm focus:border-gold focus:outline-none"
      />
      <input
        type="tel"
        name="cellPhone"
        placeholder="Cell Phone"
        required
        className="border border-zinc-300 px-4 py-3 text-sm focus:border-gold focus:outline-none"
      />
      <select
        name="topic"
        defaultValue="General Information"
        className="border border-zinc-300 px-4 py-3 text-sm text-zinc-700 focus:border-gold focus:outline-none"
      >
        <option>General Information</option>
        <option>Booking an Appointment</option>
        <option>Feedback</option>
        <option>Other</option>
      </select>
      <textarea
        name="note"
        placeholder="Note"
        rows={4}
        className="border border-zinc-300 px-4 py-3 text-sm focus:border-gold focus:outline-none"
      />

      <label className="flex items-start gap-2 text-xs text-zinc-600">
        <input type="checkbox" name="smsAppointment" className="mt-0.5" />
        I agree to receive appointment-related text messages. See our{" "}
        <a href="/policy" className="underline hover:text-gold">
          Privacy Policy
        </a>
        .
      </label>
      <label className="flex items-start gap-2 text-xs text-zinc-600">
        <input type="checkbox" name="smsMarketing" className="mt-0.5" />
        I agree to receive promotional text messages. See our{" "}
        <a href="/policy" className="underline hover:text-gold">
          Privacy Policy
        </a>
        .
      </label>

      <label className="text-sm text-zinc-700">
        Please answer with a number: {captcha.a} - {NUMBER_WORDS[captcha.b]} equals what?
        <input
          type="text"
          inputMode="numeric"
          value={captchaInput}
          onChange={(e) => setCaptchaInput(e.target.value)}
          required
          className="mt-2 block w-24 border border-zinc-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </label>

      {status === "error" && (
        <p className="text-sm text-red-600">That answer doesn&apos;t look right — please try again.</p>
      )}
      {status === "success" && (
        <p className="text-sm text-emerald-600">Thanks! We&apos;ll be in touch soon.</p>
      )}

      <button
        type="submit"
        className="mt-2 self-start bg-gold px-8 py-3 text-sm font-bold text-white transition hover:bg-gold-light"
      >
        Submit
      </button>
    </form>
  );
}
