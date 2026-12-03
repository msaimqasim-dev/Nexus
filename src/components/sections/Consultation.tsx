"use client";

import { useState, type FormEvent } from "react";
import { consultation } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

function PreviewForm() {
  const [notice, setNotice] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Approval preview only: no network request or data storage.
    setNotice(true);
  };

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate>
      <div className="form-fields">
        <label className="form-field">
          <span className="label-text">Full name</span>
          <input className="field" type="text" name="name" autoComplete="name" placeholder="Your name" />
        </label>
        <label className="form-field">
          <span className="label-text">Phone</span>
          <input className="field" type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" />
        </label>
        <label className="form-field">
          <span className="label-text">Email</span>
          <input className="field" type="email" name="email" autoComplete="email" placeholder="Your email address" />
        </label>
        <label className="form-field">
          <span className="label-text">Property interest</span>
          <select className="field field-select" name="interest" defaultValue="">
            <option value="" disabled>Select an interest</option>
            {consultation.interests.map((interest) => <option key={interest} value={interest}>{interest}</option>)}
          </select>
        </label>
      </div>
      <label className="form-field">
        <span className="label-text">Your message</span>
        <textarea className="field" name="message" placeholder="Tell us a little about what you have in mind" />
      </label>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Button type="submit" label="Book a Consultation" />
      </div>
      <p className="form-note">{consultation.previewNote}</p>
      {notice && <p className="form-preview-notice" role="status">{consultation.previewNotice}</p>}
    </form>
  );
}

export function Consultation() {
  return (
    <section id="consultation" className="consultation-section" aria-labelledby="consultation-title">
      <div className="container">
        <Reveal className="consultation-heading">
          <p className="label-text eyebrow is-inverse">{consultation.eyebrow}</p>
          <h2 id="consultation-title" className="heading is-xlarge">{consultation.title}</h2>
          <p className="paragraph">{consultation.description}</p>
        </Reveal>
        <Reveal className="form-panel consultation-single"><PreviewForm /></Reveal>
      </div>
    </section>
  );
}
