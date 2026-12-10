
"use client";

import { useState } from "react";
import { submitContactMessage } from "./actions";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setIsSubmitting(true);
    setResponseMessage("");

    const formData = new FormData(e.currentTarget);

    try {
      const result = await submitContactMessage(formData);
    console.log("Contact submission result:", result);
      setResponseMessage(result.message);
      setIsSuccess(result.success);

      if (result.success) {
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setResponseMessage("Something went wrong. Please try again.");
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Your Name
        </label>
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-600"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Your Email
        </label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-600"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Your Message
        </label>
        <textarea
          value={message}
          name="message"
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message..."
          rows={5}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-600"
        />
      </div>

      <button
  type="submit"
  disabled={isSubmitting}
  className="rounded-full bg-purple-600 px-8 py-3 font-medium text-white hover:bg-purple-700 disabled:opacity-50"
>
  {isSubmitting ? "Sending..." : "Send Message"}
</button>
{responseMessage && (
  <p className={isSuccess ? "text-sm text-green-600" : "text-sm text-red-600"}>
    {responseMessage}
  </p>
)}
    </form>
  );
}
