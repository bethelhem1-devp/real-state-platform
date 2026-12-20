import { useState } from "react";

const fieldClass =
  "w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-gold/30";

const info = [
  { icon: "📍", title: "Visit us", text: "Bole Road, Addis Ababa, Ethiopia" },
  { icon: "📞", title: "Call us", text: "+251 911 000 000" },
  { icon: "✉️", title: "Email us", text: "info@dreambuilder.et" },
  { icon: "🕘", title: "Opening hours", text: "Mon - Sat, 8:30 AM - 6:00 PM" },
];

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const update = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const e = {};
    if (values.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Enter a valid email address.";
    if (!values.subject) e.subject = "Please choose a subject.";
    if (values.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setValues({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  const border = (name) => (errors[name] ? "border-red-400" : "border-ink/10");

  return (
    <>
      <section className="bg-ink py-14 text-center text-white">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-gold-light">
          Get in touch
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
          Contact Dream Builder
        </h1>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-5">
        {/* Info cards */}
        <div className="space-y-4 lg:col-span-2">
          {info.map((i) => (
            <div key={i.title} className="flex items-start gap-4 rounded-2xl border border-gold/30 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-xl">
                {i.icon}
              </span>
              <div>
                <p className="font-display text-lg">{i.title}</p>
                <p className="text-sm text-ink/70">{i.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8 lg:col-span-3">
          <h2 className="font-display text-2xl">Send us a message</h2>

          {status === "sent" ? (
            <div role="status" className="mt-6 rounded-xl bg-green-50 p-5 text-sm text-green-800">
              ✅ Thank you! Our team will reply within one business day.
              <button onClick={() => setStatus("idle")} className="mt-3 block font-medium underline">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1 block text-sm font-medium">Name</label>
                  <input id="c-name" name="name" value={values.name} onChange={update}
                    aria-invalid={!!errors.name} className={`${fieldClass} ${border("name")}`} />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1 block text-sm font-medium">Email</label>
                  <input id="c-email" name="email" type="email" value={values.email} onChange={update}
                    aria-invalid={!!errors.email} className={`${fieldClass} ${border("email")}`} />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="mb-1 block text-sm font-medium">Subject</label>
                <select id="c-subject" name="subject" value={values.subject} onChange={update}
                  aria-invalid={!!errors.subject} className={`${fieldClass} ${border("subject")}`}>
                  <option value="">Choose a subject</option>
                  <option>I want to buy a property</option>
                  <option>I want to rent a property</option>
                  <option>I want to list my property</option>
                  <option>Other</option>
                </select>
                {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="c-message" className="mb-1 block text-sm font-medium">Message</label>
                <textarea id="c-message" name="message" rows="5" value={values.message} onChange={update}
                  aria-invalid={!!errors.message} className={`${fieldClass} ${border("message")}`} />
                {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-gold px-8 py-3 text-sm font-semibold text-ink transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}