"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { HiOutlineMail, HiOutlineUserGroup } from "react-icons/hi";
import { FaShieldAlt } from "react-icons/fa";
import { IoRocketOutline, IoSend } from "react-icons/io5";
import { FiUser, FiPhone, FiEdit, FiMapPin, FiCheckCircle } from "react-icons/fi";
import { MdKeyboardArrowDown } from "react-icons/md";
import { indiaStates, loadIndiaCities, useIndiaCities } from "../../layouts/data/indiaPlaces";
import { EASE, Reveal, RevealGroup, RevealItem, SplitWords } from "../../layouts/ui/Motion";
import { Eyebrow, Wrap, headingClass } from "./ui";

const features = [
  { icon: IoRocketOutline, title: "Quick Response", note: "We reply within 24 hours" },
  { icon: FaShieldAlt, title: "Confidential & Secure", note: "Your information is always safe with us" },
  { icon: HiOutlineUserGroup, title: "Expert Team", note: "Solution-focused professionals" },
];

const team = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/45.jpg",
];

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  state: "",
  city: "",
  message: "",
};

const fieldClass =
  "flex items-center gap-3 rounded-xl border border-line bg-mist/70 px-4 transition-all duration-300 focus-within:border-orchid focus-within:bg-cloud focus-within:shadow-[0_0_0_4px_rgba(139,71,155,0.12)]";
const inputClass =
  "h-[52px] w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-mute";
const selectClass = `${inputClass} cursor-pointer appearance-none`;

function Field({ icon: Icon, label, htmlFor, children, select = false, className = "" }) {
  return (
    <div className={`${fieldClass} ${className}`}>
      {Icon ? <Icon className="shrink-0 text-lg text-orchid" /> : null}
      <label htmlFor={htmlFor} className="sr-only">
        {label}
      </label>
      {children}
      {select ? <MdKeyboardArrowDown className="pointer-events-none shrink-0 text-xl text-orchid" /> : null}
    </div>
  );
}

// index / id / className: the contact page shows this same form as its first
// section, with another number and an id of its own (see contact/page.js).
function ContactSection({ index = "09", id = "contact", className = "" }) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // NOTE: same behaviour as the original form — it is not connected to a
  // backend yet. Send `formData` to your API / email service here.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log(formData);
      setSubmitted(true);
      setFormData(EMPTY_FORM);
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // The city list (about 50 KB) is downloaded the first time it is needed.
  const cities = useIndiaCities(formData.state);

  return (
    <section id={id} className={`relative py-20 lg:py-28 ${className}`}>
      <Wrap>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left */}
          <div className="flex flex-col lg:col-span-5">
            <Reveal>
              <Eyebrow index={index}>Let&apos;s connect</Eyebrow>
            </Reveal>
            <SplitWords
              as="h2"
              parts={[
                ["Have a project in mind? We'd", ""],
                ["love to hear", "text-orchid"],
                ["about it.", ""],
              ]}
              className={`mt-6 ${headingClass}`}
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
                Whether you have a question, need a quote, or just want to say
                hello — our team is ready to help.
              </p>
            </Reveal>

            <RevealGroup className="mt-9 space-y-3">
              {features.map(({ icon: Icon, title, note }) => (
                <RevealItem key={title}>
                  <div className="group flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-cloud text-xl text-orchid transition-all duration-500 ease-out-expo group-hover:-rotate-6 group-hover:bg-plum group-hover:text-white">
                      <Icon />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{title}</span>
                      <span className="block text-sm text-ink-soft">{note}</span>
                    </span>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.2} className="mt-10 lg:mt-auto lg:pt-10">
              <div className="flex items-center gap-4 rounded-xl border border-line bg-cloud p-4">
                <div className="flex -space-x-3">
                  {team.map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="h-12 w-12 rounded-lg border-2 border-cloud object-cover"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">20+ experts ready to help</p>
                  <p className="mt-0.5 text-xs text-ink-soft">Let’s build something amazing together.</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal y={60} className="lg:col-span-7">
            <div className="rounded-xl border border-line bg-cloud p-6 shadow-[0_50px_100px_-60px_rgba(75,33,93,0.55)] sm:p-9">
              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                Send us a message
              </h3>
              <p className="mt-1.5 text-ink-soft">We’ll get back to you shortly.</p>

              <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-3.5">
                <AnimatePresence>
                  {submitted && (
                    <m.div
                      role="status"
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <p className="flex items-center gap-2 rounded-xl border border-orchid-soft bg-petal px-4 py-3 text-sm font-medium text-plum">
                        <FiCheckCircle className="text-base" />
                        Message sent successfully.
                      </p>
                    </m.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  <Field icon={FiUser} label="Your name" htmlFor="contact-name">
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      placeholder="Your Name"
                      className={inputClass}
                    />
                  </Field>
                  <Field icon={HiOutlineMail} label="Your email" htmlFor="contact-email">
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      placeholder="Your Email"
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  <Field icon={FiPhone} label="Phone number" htmlFor="contact-phone">
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      placeholder="Phone Number"
                      className={inputClass}
                    />
                  </Field>
                  <Field icon={FiEdit} label="Service" htmlFor="contact-subject" select>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`${selectClass} ${formData.subject ? "" : "text-ink-mute"}`}
                    >
                      <option value="">Select Service</option>
                      <option value="web">Web Development</option>
                      <option value="app">App Development</option>
                      <option value="design">UI/UX Design</option>
                      <option value="marketing">Digital Marketing</option>
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  <Field icon={FiMapPin} label="State" htmlFor="contact-state" select>
                    <select
                      id="contact-state"
                      name="state"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value, city: "" })}
                      onFocus={loadIndiaCities}
                      className={`${selectClass} ${formData.state ? "" : "text-ink-mute"}`}
                    >
                      <option value="">Select State</option>
                      {indiaStates.map((s) => (
                        <option key={s.isoCode} value={s.isoCode}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field
                    icon={FiMapPin}
                    label="City"
                    htmlFor="contact-city"
                    select
                    className={formData.state ? "" : "opacity-60"}
                  >
                    <select
                      id="contact-city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      disabled={!formData.state}
                      className={`${selectClass} ${formData.city ? "" : "text-ink-mute"}`}
                    >
                      <option value="">Select City</option>
                      {cities.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className={`${fieldClass} items-start py-3.5`}>
                  <FiEdit className="mt-0.5 shrink-0 text-lg text-orchid" />
                  <label htmlFor="contact-message" className="sr-only">
                    Tell us about your project
                  </label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your project..."
                    className="w-full resize-none bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-mute"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative mt-1 flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-plum font-medium text-white disabled:opacity-50"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 translate-y-[101%] bg-orchid transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
                  />
                  <IoSend className="relative transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                  <span className="relative">{loading ? "Sending..." : "Send Message"}</span>
                </button>

                <p className="text-center text-xs text-ink-mute">Your information is secure.</p>
              </form>
            </div>
          </Reveal>
        </div>
      </Wrap>
    </section>
  );
}

export default ContactSection;
