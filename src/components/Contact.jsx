import { useState } from "react";
import { SectionWrapper } from "../hoc";
import { contactService } from "../utils/api";
import { usePortfolioData } from "../context/PortfolioContext";

const EMPTY_FORM = { name: "", email: "", message: "" };
const FIELD =
  "block w-full bg-transparent border-b border-band-line py-3 text-lg text-band-text outline-none focus:border-lilac focus-visible:outline-none transition-colors";

const Contact = () => {
  const email = usePortfolioData()?.socials?.email;
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    contactService
      .create(form)
      .then(() => {
        setStatus("sent");
        setForm(EMPTY_FORM);
      })
      .catch((err) => {
        console.error("Contact form error:", err);
        setStatus("failed");
      });
  };

  return (
    <div className="grid lg:grid-cols-12 gap-x-8 gap-y-12 text-band-text">
      <div className="lg:col-span-6">
        <h2 className="max-w-[7em] text-5xl lg:text-[72px] leading-[1] tracking-[-0.032em]">
          Have something that needs building?
        </h2>
        {email && (
          <a href={`mailto:${email}`} className="mt-8 inline-flex items-center min-h-[44px] underline underline-offset-4">
            {email}
          </a>
        )}
      </div>

      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-8">
        <label className="block text-sm text-band-muted">
          Your name
          <input type="text" name="name" required autoComplete="name" value={form.name} onChange={handleChange} className={FIELD} />
        </label>
        <label className="block text-sm text-band-muted">
          Your email
          <input type="email" name="email" required autoComplete="email" value={form.email} onChange={handleChange} className={FIELD} />
        </label>
        <label className="block text-sm text-band-muted">
          What are you working on?
          <textarea name="message" rows="3" required value={form.message} onChange={handleChange} className={`${FIELD} resize-y`} />
        </label>
        <button type="submit" disabled={status === "sending"} className="btn-lilac w-full sm:w-auto">
          {status === "sending" ? "Sending" : "Send message"}
        </button>
        <p role="status" className="min-h-[1.5rem]">
          {status === "sent" && "Your message is on its way. I'll reply by email."}
          {status === "failed" && "That didn't send. Your message is still here, so please try again."}
        </p>
      </form>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
