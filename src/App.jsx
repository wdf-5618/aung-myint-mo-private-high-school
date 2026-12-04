import React, { useState } from "react";
import { school } from "./content.js";
import { sendSchoolEnquiry } from "./lib/enquiry.js";
import StaffInbox from "./components/StaffInbox.jsx";

const navItems = [
  ["Our approach", "#approach"],
  ["Learning", "#learning"],
  ["Admissions", "#admissions"],
  ["Questions", "#questions"],
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Header({ showStaff, setShowStaff }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-brand-group">
          <a className="brand" href="#top" onClick={closeMenu} aria-label={school.name + " home"}>
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="brand-copy">
              <strong>{school.shortName}</strong>
              <small>PRIVATE HIGH SCHOOL</small>
            </span>
          </a>
          <button className="staff-access-trigger" type="button" aria-expanded={showStaff} onClick={() => setShowStaff((value) => !value)}>
            {showStaff ? "Close staff access" : "Staff access"}
          </button>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={"primary-nav" + (menuOpen ? " is-open" : "")}
          aria-label="Primary navigation"
        >
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#enquire" onClick={closeMenu}>
            Enquire <ArrowIcon />
          </a>
        </nav>
      </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={"section-heading align-" + align}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function ApproachCard({ item }) {
  return (
    <article className="approach-card">
      <span className="card-number">{item.number}</span>
      <div className="card-symbol" aria-hidden="true">
        {item.number === "01" ? "✳" : item.number === "02" ? "↗" : "◎"}
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
}

function EnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [draft, setDraft] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      parentName: String(formData.get("parentName") || "").trim(),
      studentName: String(formData.get("studentName") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      classInterest: String(formData.get("classInterest") || "").trim(),
      preferredContact: String(formData.get("preferredContact") || "Phone"),
      message: String(formData.get("message") || "").trim(),
      consent: formData.get("consent") === "on",
    };

    if (!payload.parentName || !payload.phone || !payload.classInterest || !payload.consent) {
      setStatus({ kind: "error", text: "Please complete the required fields and confirm that the school may use your details to reply." });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const result = await sendSchoolEnquiry(payload);
      if (result.sent) {
        setStatus({ kind: "success", text: "Your enquiry was saved successfully. The school has not been notified automatically." });
        setDraft("");
        form.reset();
      } else {
        const message = [
          "Admissions enquiry — " + school.name,
          "Parent / guardian: " + payload.parentName,
          "Student: " + (payload.studentName || "Not provided"),
          "Phone: " + payload.phone,
          "Class / level: " + payload.classInterest,
          "Preferred contact: " + payload.preferredContact,
          "Message: " + (payload.message || "None"),
        ].join("\n");
        setDraft(message);
        setStatus({
          kind: "notice",
          text: "The admissions inbox is not connected yet. Your details have not been sent or stored. You can copy this enquiry text and contact the school through its confirmed channel.",
        });
      }
    } catch (error) {
      setStatus({
        kind: "error",
        text: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus({ kind: "success", text: "Enquiry text copied. It has not been sent to the school." });
    } catch {
      setStatus({ kind: "error", text: "Your browser could not copy the enquiry. Select the text and copy it manually." });
    }
  }

  return (
    <div className="enquiry-card">
      <div className="form-heading">
        <span className="form-index">01 / ADMISSIONS</span>
        <h3>Start a conversation</h3>
        <p>Share a few details and ask the school about current admission options.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <label className="field">
            <span>Parent or guardian name <b>*</b></span>
            <input name="parentName" autoComplete="name" maxLength="100" required placeholder="Your full name" />
          </label>
          <label className="field">
            <span>Student name</span>
            <input name="studentName" maxLength="100" placeholder="Student name (optional)" />
          </label>
          <label className="field">
            <span>Phone number <b>*</b></span>
            <input name="phone" type="tel" autoComplete="tel" maxLength="40" required placeholder="A number the school can reach" />
          </label>
          <label className="field">
            <span>Class or level of interest <b>*</b></span>
            <input name="classInterest" maxLength="80" required placeholder="Please specify" />
          </label>
          <label className="field field-full">
            <span>Preferred way to contact you</span>
            <select name="preferredContact" defaultValue="Phone">
              <option>Phone</option>
              <option>SMS</option>
              <option>Messaging app</option>
            </select>
          </label>
          <label className="field field-full">
            <span>Your question</span>
            <textarea name="message" rows="4" maxLength="700" placeholder="Ask about enrolment, documents, fees, a visit or another question." />
          </label>
        </div>
        <label className="consent-field">
          <input type="checkbox" name="consent" required />
          <span>I agree that the school may use these details to respond to this admissions enquiry.</span>
        </label>

        <button className="button button-dark form-submit" type="submit" disabled={submitting}>
          {submitting ? "Sending…" : "Send enquiry"} <ArrowIcon />
        </button>
        <p className="form-privacy">
          Only share information needed for the enquiry. This form does not store entries in the browser.
        </p>

        {status && (
          <div className={"form-status status-" + status.kind} role={status.kind === "error" ? "alert" : "status"}>
            {status.text}
          </div>
        )}
        {draft && (
          <div className="draft-panel">
            <label htmlFor="enquiry-draft">Enquiry text</label>
            <textarea id="enquiry-draft" rows="7" readOnly value={draft} />
            <button className="button button-outline copy-button" type="button" onClick={copyDraft}>
              Copy enquiry text
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [showStaff, setShowStaff] = useState(false);

  return (
    <div id="top" className="app-shell">
      <div className="demo-preview-banner" role="note">
        <strong>DEMO PREVIEW ONLY</strong>
        <span>Sample business details, programmes, menu items, prices and contacts. Not approved for real customer use.</span>
      </div>
      <Header showStaff={showStaff} setShowStaff={setShowStaff} />
      <main id="main">
        <section className="hero-section">
          <div className="hero-backdrop" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-sun" />
          </div>
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> LEARNING • GUIDANCE • GROWTH</p>
              <h1>Every learner deserves <em>room to grow.</em></h1>
              <p className="hero-description">{school.introduction}</p>
              <div className="hero-actions">
                <a className="button button-cream" href="#admissions">Explore admissions <ArrowIcon /></a>
                <a className="text-link text-link-light" href="#approach">Discover our approach</a>
              </div>
            </div>
            <div className="hero-art" aria-label="Illustration of an open book and growing leaves">
              <div className="art-label art-label-top">LEARN WITH PURPOSE</div>
              <div className="book-illustration">
                <div className="book-page page-left"><span /><span /><span /></div>
                <div className="book-page page-right"><span /><span /><span /></div>
                <div className="book-spine" />
                <div className="book-leaf leaf-one" />
                <div className="book-leaf leaf-two" />
                <div className="book-leaf leaf-three" />
              </div>
              <div className="art-label art-label-bottom">A FOUNDATION FOR TOMORROW</div>
            </div>
            <div className="hero-bottom-note">
              <span>01</span>
              <span>Education begins with possibility</span>
              <span className="note-line" />
            </div>
          </div>
        </section>

        <section className="intro-section section-wrap" id="about">
          <div className="intro-aside">
            <p className="eyebrow">A PLACE TO BEGIN</p>
            <div className="intro-mark" aria-hidden="true">A<span>M</span></div>
            <p className="intro-aside-note">A thoughtful school experience starts with clear communication and care for each learner.</p>
          </div>
          <div className="intro-main">
            <h2>Learning is more than a lesson. It is a <span>journey of confidence.</span></h2>
            <p>{school.overview}</p>
            <a className="underlined-link" href="#enquire">Talk with the school <ArrowIcon /></a>
          </div>
        </section>

        <section className="approach-section section-wrap" id="approach">
          <SectionHeading
            eyebrow="WHAT MATTERS"
            title="A steady foundation. A wider horizon."
            description="A proposed message for the school website, to be aligned with the school's actual values and teaching approach."
          />
          <div className="approach-grid">
            {school.approach.map((item) => <ApproachCard key={item.number} item={item} />)}
          </div>
        </section>

        <section className="learning-section" id="learning">
          <div className="learning-inner section-wrap">
            <div className="learning-copy">
              <p className="eyebrow eyebrow-light">THE LEARNING EXPERIENCE</p>
              <h2>Clear goals. <em>Meaningful progress.</em></h2>
              <p>
                Every family should be able to understand what a learner will study, how progress is supported and who to contact when questions arise.
              </p>
              <a className="button button-cream" href="#questions">Read common questions <ArrowIcon /></a>
            </div>
            <div className="learning-steps">
              <article>
                <span>01</span>
                <div><h3>Understand the path</h3><p>Ask about the class, curriculum and learning outcomes that apply to the student.</p></div>
              </article>
              <article>
                <span>02</span>
                <div><h3>Stay connected</h3><p>Agree how the school and family will share updates and discuss progress.</p></div>
              </article>
              <article>
                <span>03</span>
                <div><h3>Keep moving forward</h3><p>Make the next learning step clear, with guidance that fits the learner.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="admissions-section section-wrap" id="admissions">
          <div className="admissions-heading">
            <SectionHeading
              eyebrow="ADMISSIONS"
              title="A clear next step for your family."
              description="Start with a question. The school can confirm current availability, requirements, fees and dates directly."
            />
            <a className="underlined-link" href="#enquire">Make an enquiry <ArrowIcon /></a>
          </div>
          <div className="admissions-grid">
            {school.admissions.map((item) => (
              <article className="admission-step" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="questions-section section-wrap" id="questions">
          <div className="questions-intro">
            <p className="eyebrow">GOOD TO KNOW</p>
            <h2>Questions families often ask.</h2>
            <p>For decisions about admission, always confirm the latest information directly with the school.</p>
          </div>
          <div className="faq-list">
            {school.faqs.map((item, index) => {
              const expanded = openFaq === index;
              return (
                <article className={"faq-item" + (expanded ? " is-open" : "")} key={item.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={"faq-answer-" + index}
                      onClick={() => setOpenFaq(expanded ? -1 : index)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-plus" aria-hidden="true">{expanded ? "−" : "+"}</span>
                    </button>
                  </h3>
                  <div className="faq-answer" id={"faq-answer-" + index} hidden={!expanded}>
                    <p>{item.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="enquiry-section" id="enquire">
          <div className="enquiry-inner section-wrap">
            <div className="enquiry-copy">
              <p className="eyebrow eyebrow-light">LET'S TALK</p>
              <h2>Begin with a <em>conversation.</em></h2>
              <p>Ask about current classes, admissions or arranging a visit. The school should provide the latest official details before you make a decision.</p>
              <div className="contact-detail">
                <span className="contact-symbol" aria-hidden="true">✳</span>
                <div>
                  <strong>Sample contact details · demo only</strong>
                  <p><b>Address:</b> {school.contact.address}</p>
                  <p><b>Phone:</b> {school.contact.phone}</p>
                  <p><b>Email:</b> {school.contact.email}</p>
                  <p><b>Hours:</b> {school.contact.hours}</p>
                </div>
              </div>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>
      {showStaff && <StaffInbox siteKey="school" table="school_admissions_enquiries" siteName="Aung Myint Mo" fields={[{"key":"created_at","label":"Submitted"},{"key":"parent_name","label":"Parent / guardian"},{"key":"student_name","label":"Student"},{"key":"phone","label":"Phone"},{"key":"class_interest","label":"Class / level"},{"key":"preferred_contact","label":"Preferred contact"},{"key":"message","label":"Message"}]} />}
      <footer className="site-footer">
        <div className="footer-inner">
          <a className="footer-brand" href="#top">{school.name}</a>
          <p>Learning • Guidance • Growth</p>
          <a href="#top" className="back-to-top">Back to top ↑</a>
          <small>Website content and admissions information must be verified by the school before public launch.</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
