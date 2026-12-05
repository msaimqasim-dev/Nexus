"use client";

import { useState, type FormEvent } from "react";
import { consultation } from "@/content/site";
import { inquiryOptions, type Interest } from "@/content/inner-pages";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function InquiryForm({ extended = false, initialInterest = "" }: {
  extended?: boolean;
  initialInterest?: Interest | "";
}) {
  const [notice, setNotice] = useState(false);
  const options = extended ? inquiryOptions : consultation.interests.map((interest) => [interest, interest]);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Approval preview only: no network request or data storage.
    setNotice(true);
  };

  return (
    <form className="inquiry-form" method="dialog" onSubmit={onSubmit} noValidate={!extended}>
      <div className="form-fields">
        <label className="form-field">
          <span className="label-text">Full name</span>
          <input className="field" type="text" name="name" autoComplete="name" placeholder="Your name" required={extended} />
        </label>
        <label className="form-field">
          <span className="label-text">Phone</span>
          <input className="field" type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" required={extended} />
        </label>
        <label className="form-field">
          <span className="label-text">Email</span>
          <input className="field" type="email" name="email" autoComplete="email" placeholder="Your email address" required={extended} />
        </label>
        {extended && (
          <label className="form-field">
            <span className="label-text">Preferred city or property location</span>
            <input className="field" type="text" name="location" placeholder="City or area" />
          </label>
        )}
        <label className="form-field">
          <span className="label-text">{extended ? "Property or service interest" : "Property interest"}</span>
          <select className="field field-select" name="interest" defaultValue={initialInterest} required={extended}>
            <option value="" disabled>Select an interest</option>
            {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>
      <label className="form-field">
        <span className="label-text">Your message</span>
        <textarea className="field" name="message" placeholder="Tell us a little about what you have in mind" required={extended} />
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
        <Reveal className="form-panel consultation-single"><InquiryForm /></Reveal>
      </div>
    </section>
  );
}
