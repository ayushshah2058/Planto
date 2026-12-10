import { useState } from 'react';
import SectionTitle from '../components/SectionTitle.jsx';

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container-x max-w-2xl py-12">
      <SectionTitle>Contact Us</SectionTitle>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
          e.target.reset();
        }}
        className="glass space-y-4 rounded-3xl p-6 sm:p-8"
      >
        <input required className="input" placeholder="Your name" aria-label="Name" />
        <input required type="email" className="input" placeholder="Email" aria-label="Email" />
        <textarea required rows={5} className="input" placeholder="How can we help?" aria-label="Message" />
        <button className="btn-solid w-full">Send Message</button>
        {sent && <p className="text-center text-sm text-leaf-300">Thanks! We will get back to you soon.</p>}
      </form>
    </div>
  );
}
