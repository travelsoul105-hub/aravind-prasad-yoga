"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const subjects = [
  "Teacher Training",
  "Retreat Booking",
  "Corporate Workshop",
  "Media / Press",
  "International Collaboration",
  "Other",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    const subject = encodeURIComponent(
      `[${data.subject}] Message from ${data.name}`
    );
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\nMessage:\n${data.message}`
    );
    window.location.href = `mailto:aravindprasad2285@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <CheckCircle size={48} className="text-gold mb-4" />
        <h3 className="font-cormorant text-3xl font-semibold text-forest mb-3">
          Opening your email client&hellip;
        </h3>
        <p className="font-inter text-sm text-charcoal/60">
          Your message is ready to send. If it didn&apos;t open automatically,
          write to{" "}
          <a
            href="mailto:aravindprasad2285@gmail.com"
            className="text-terracotta underline"
          >
            aravindprasad2285@gmail.com
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Name */}
      <div>
        <label className="block font-inter text-xs uppercase tracking-widest text-charcoal/50 mb-2">
          Name <span className="text-terracotta">*</span>
        </label>
        <input
          type="text"
          placeholder="Your full name"
          className={`w-full bg-transparent border px-4 py-3.5 font-inter text-sm text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-forest transition-colors ${
            errors.name ? "border-terracotta" : "border-ivory-dark"
          }`}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && (
          <p className="mt-1.5 font-inter text-xs text-terracotta">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block font-inter text-xs uppercase tracking-widest text-charcoal/50 mb-2">
          Email <span className="text-terracotta">*</span>
        </label>
        <input
          type="email"
          placeholder="your@email.com"
          className={`w-full bg-transparent border px-4 py-3.5 font-inter text-sm text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-forest transition-colors ${
            errors.email ? "border-terracotta" : "border-ivory-dark"
          }`}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email",
            },
          })}
        />
        {errors.email && (
          <p className="mt-1.5 font-inter text-xs text-terracotta">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Subject */}
      <div>
        <label className="block font-inter text-xs uppercase tracking-widest text-charcoal/50 mb-2">
          Subject <span className="text-terracotta">*</span>
        </label>
        <select
          className={`w-full bg-ivory border px-4 py-3.5 font-inter text-sm text-charcoal focus:outline-none focus:border-forest transition-colors appearance-none cursor-pointer ${
            errors.subject ? "border-terracotta" : "border-ivory-dark"
          }`}
          {...register("subject", { required: "Please select a subject" })}
          defaultValue=""
        >
          <option value="" disabled>
            Select a subject
          </option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.subject && (
          <p className="mt-1.5 font-inter text-xs text-terracotta">
            {errors.subject.message}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label className="block font-inter text-xs uppercase tracking-widest text-charcoal/50 mb-2">
          Message <span className="text-terracotta">*</span>
        </label>
        <textarea
          rows={6}
          placeholder="Tell us how we can help you..."
          className={`w-full bg-transparent border px-4 py-3.5 font-inter text-sm text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-forest transition-colors resize-none ${
            errors.message ? "border-terracotta" : "border-ivory-dark"
          }`}
          {...register("message", {
            required: "Message is required",
            minLength: {
              value: 20,
              message: "Please write at least 20 characters",
            },
          })}
        />
        {errors.message && (
          <p className="mt-1.5 font-inter text-xs text-terracotta">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full sm:w-auto justify-center disabled:opacity-60"
      >
        Send Message <Send size={14} />
      </button>
    </form>
  );
}
