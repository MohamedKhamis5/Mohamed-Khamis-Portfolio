import { useState } from "react";
import { MdOutlineSend } from "react-icons/md";

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = formData.get("email");
    const payload = {
      name: formData.get("name"),
      email,
      _replyto: email,
      _subject: formData.get("subject"),
      message: formData.get("message"),
    };

    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/mohamedkhamis2576@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );
      const result = await response.json();

      if (!response.ok || (result.success !== true && result.success !== "true")) {
        throw new Error(result.message || "The email service rejected the submission.");
      }

      form.reset();
      setStatus({ type: "success", message: "Your message was sent successfully." });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus({
        type: "error",
        message: `Sending failed: ${error instanceof Error ? error.message : "Unexpected error."} If this is the first submission, check the recipient inbox for FormSubmit's activation email.`,
      });
    } finally {
      setIsSending(false);
    }
  }

  const label = "mb-1 block text-sm font-semibold text-[#1f1f1c]";
  const field =
    "w-full rounded-lg border border-[#85857f] bg-transparent px-[17px] text-[17.5px] placeholder:text-[#5c5c57] outline-none focus:border-[#184e47]";

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-[26px] border border-background bg-surface px-5 py-8 sm:p-16"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>Name</label>
          <input id="contact-name" name="name" type="text" placeholder="Your full name" className={`${field} h-11`} required />
        </div>

        <div>
          <label htmlFor="contact-email" className={label}>Email</label>
          <input id="contact-email" name="email" type="email" placeholder="you@company.com" className={`${field} h-11`} required />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className={label}>Subject</label>
          <input id="contact-subject" name="subject" type="text" placeholder="Project inquiry or role opportunity" className={`${field} h-11`} required />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={label}>Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about your project, timeline, or team..."
            className={`${field} block h-40 resize-none py-2.5`}
            required
          />
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        {status && (
          <p
            role="status"
            className={status.type === "success" ? "text-sm text-accent" : "text-sm text-red-700"}
          >
            {status.message}
          </p>
        )}
        <button
          type="submit"
          disabled={isSending}
          className="ml-auto flex h-14 items-center gap-2.5 rounded-lg bg-[#184e47] px-8 font-semibold text-white transition duration-200 hover:bg-[#123d37] hover:scale-110 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
        >
          {isSending ? "Sending..." : "Send Message"}
          <MdOutlineSend className="text-lg" />
        </button>
      </div>
    </form>
  );
}