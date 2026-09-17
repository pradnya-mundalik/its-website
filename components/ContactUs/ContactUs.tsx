"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  CountryCode,
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
  parsePhoneNumber,
} from "libphonenumber-js";

import styles from "./ContactUs.module.css";

type FormData = {
  name: string;
  email: string;
  company: string;
  phone: string;
  interest: string;
  message: string;
};


type FormErrors = Partial<Record<keyof FormData, string>>;

type CountryOption = {
  code: CountryCode;
  name: string;
  flag: string;
  callingCode: string;
};

const getFlagEmoji = (countryCode: string) =>
  countryCode
    .toUpperCase()
    .replace(/./g, (char) =>
      String.fromCodePoint(127397 + char.charCodeAt(0))
    );

const countryNames = new Intl.DisplayNames(["en"], {
  type: "region",
});

const countries: CountryOption[] = getCountries()
  .map((code) => ({
    code,
    name: countryNames.of(code) || code,
    flag: getFlagEmoji(code),
    callingCode: `+${getCountryCallingCode(code)}`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const initialForm: FormData = {
  name: "",
  email: "",
  company: "",
  phone: "",
  interest: "",
  message: "",
};

export default function ContactUs() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCode>("US");

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [countrySearch, setCountrySearch] = useState("");
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);

  const countryDropdownRef = useRef<HTMLDivElement>(null);

  const selectedCountryData =
    countries.find((country) => country.code === selectedCountry) ||
    countries.find((country) => country.code === "US")!;

  const callingCode = getCountryCallingCode(selectedCountry);

  const filteredCountries = countries
    .filter((country) => {
      const search = countrySearch.trim().toLowerCase();

      if (!search) return true;

      return (
        country.name.toLowerCase().includes(search) ||
        country.code.toLowerCase().includes(search) ||
        country.callingCode.includes(search)
      );
    })
    .sort((a, b) => {
      const search = countrySearch.trim().toLowerCase();

      if (!search) return a.name.localeCompare(b.name);

      const aStarts =
        a.name.toLowerCase().startsWith(search) ||
        a.code.toLowerCase().startsWith(search) ||
        a.callingCode === search ||
        a.callingCode === `+${search}`;

      const bStarts =
        b.name.toLowerCase().startsWith(search) ||
        b.code.toLowerCase().startsWith(search) ||
        b.callingCode === search ||
        b.callingCode === `+${search}`;

      if (aStarts !== bStarts) return aStarts ? -1 : 1;

      return a.name.localeCompare(b.name);
    });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(event.target as Node)
      ) {
        setCountryDropdownOpen(false);
        setCountrySearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectCountry = (country: CountryOption) => {
    setSelectedCountry(country.code);
    setCountryDropdownOpen(false);
    setCountrySearch("");

    setErrors((previous) => ({
      ...previous,
      phone: "",
    }));

    setFormError("");
    setSuccessMessage("");
  };

  const handleCountryTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setCountryDropdownOpen(true);
      setCountrySearch("");
      return;
    }

    if (event.key === "Escape") {
      setCountryDropdownOpen(false);
      setCountrySearch("");
      return;
    }

    if (/^[a-zA-Z0-9+]$/.test(event.key)) {
      setCountryDropdownOpen(true);
      setCountrySearch(event.key);
    }
  };

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name as keyof FormData]) {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }

    setFormError("");
    setSuccessMessage("");
  };

  const getPhonePlaceholder = () => {
    switch (selectedCountry) {
      case "US":
      case "CA":
        return "(210) 555-1234";

      case "IN":
        return "98765 43210";

      case "GB":
        return "07123 456789";

      case "AU":
        return "0412 345 678";

      case "AE":
        return "050 123 4567";

      case "SG":
        return "8123 4567";

      case "JP":
        return "090 1234 5678";

      default:
        return "Enter phone number";
    }
  };

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    const name = formData.name.trim();
    const email = formData.email.trim();
    const company = formData.company.trim();
    const phone = formData.phone.trim();
    const interest = formData.interest.trim();
    const message = formData.message.trim();

    if (!name) {
      newErrors.name = "Please enter your name.";
    } else if (name.length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    if (!email) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!company) {
      newErrors.company = "Please enter your company name.";
    }

    if (!phone) {
      newErrors.phone = "Please enter your phone number.";
    } else {
      try {
        const isValid = isValidPhoneNumber(
          phone,
          selectedCountry
        );

        if (!isValid) {
          newErrors.phone = `Please enter a valid ${selectedCountryData?.name} phone number.`;
        }
      } catch {
        newErrors.phone = "Please enter a valid phone number.";
      }
    }

    if (!interest) {
      newErrors.interest = "Please select an area of interest.";
    }

    if (!message) {
      newErrors.message = "Please tell us how we can help.";
    } else if (message.length < 10) {
      newErrors.message =
        "Please provide a little more detail.";
    }

    return newErrors;
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setSuccessMessage("");
    setFormError("");

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_BOOK_TEMPLATE_ID;

    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormError(
        "Email service is not configured. Please try again later."
      );
      setIsSubmitting(false);
      return;
    }

    let fullPhoneNumber = "";

    try {
      const parsedPhone = parsePhoneNumber(
        formData.phone.trim(),
        selectedCountry
      );

      if (!parsedPhone) {
        setFormError(
          "Unable to process the phone number. Please check it and try again."
        );
        setIsSubmitting(false);
        return;
      }

      fullPhoneNumber = parsedPhone.number;
    } catch {
      setFormError(
        "Unable to process the phone number. Please check it and try again."
      );
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          phone: fullPhoneNumber,
          interest: formData.interest.trim(),
          message: formData.message.trim(),
        },
        {
          publicKey,
        }
      );

      setSuccessMessage(
        "Thank you! Your message has been sent successfully. Our team will get back to you shortly."
      );

      setFormData(initialForm);
      setSelectedCountry("US");
      setErrors({});
    } catch (error) {
      console.error("EmailJS submission failed:", error);

      setFormError(
        "Something went wrong while sending your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              GET IN TOUCH
            </span>

            <h1>
              Let&apos;s build a smarter
              <span> IT tomorrow.</span>
            </h1>

            <p>
              Whether you are planning a new IT initiative,
              improving an existing environment, or simply
              exploring what is possible, our team is here to
              help.
            </p>

            <div className={styles.contactDetails}>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M4 5h16v14H4z" />
                    <path d="m4 6 8 6 8-6" />
                  </svg>
                </div>

                <div>
                  <span>Email us</span>
                  <a href="mailto:hello@its.com">
                    hello@its.com
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M6 3h4l2 5-2.5 1.8a15 15 0 0 0 4.7 4.7L16 12l5 2v4c0 1.1-.9 2-2 2C10.7 20 4 13.3 4 5a2 2 0 0 1 2-2z" />
                  </svg>
                </div>

                <div>
                  <span>Call us</span>
                  <a href="tel:+10000000000">
                    +1 (000) 000-0000
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>

                <div>
                  <span>Our office</span>
                  <strong>
                    San Antonio, Texas
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.mapVisual}>
            <Image
              src="/images/contact-world-map.svg"
              alt="Global IT network"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 55vw"
              className={styles.worldMap}
            />

            <div className={styles.mapOverlay}>
              <span>GLOBAL</span>
              <strong>IT CONNECTION</strong>
            </div>

            <div className={styles.mapCaption}>
              <span className={styles.mapDot} />
              <span>Connected globally</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className={styles.formSection}>
        <div className={styles.formContainer}>
          <div className={styles.formIntro}>
            <span className={styles.eyebrow}>
              START A CONVERSATION
            </span>

            <h2>
              Tell us what you&apos;re
              <span> working on.</span>
            </h2>

            <p>
              Share a few details about your requirements and
              our team will connect with you to understand your
              needs and discuss the right approach.
            </p>

            <div className={styles.nextSteps}>
              <div className={styles.nextStep}>
                <span>01</span>
                <div>
                  <strong>Understand</strong>
                  <p>
                    We learn about your environment,
                    priorities, and goals.
                  </p>
                </div>
              </div>

              <div className={styles.nextStep}>
                <span>02</span>
                <div>
                  <strong>Recommend</strong>
                  <p>
                    We identify practical solutions for
                    your requirements.
                  </p>
                </div>
              </div>

              <div className={styles.nextStep}>
                <span>03</span>
                <div>
                  <strong>Support</strong>
                  <p>
                    We help you move forward with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className={styles.formGrid}>
              {/* NAME */}
              <div className={styles.field}>
                <label htmlFor="name">
                  Full Name <span>*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  className={
                    errors.name
                      ? styles.inputError
                      : ""
                  }
                />

                {errors.name && (
                  <small className={styles.errorMessage}>
                    {errors.name}
                  </small>
                )}
              </div>

              {/* EMAIL */}
              <div className={styles.field}>
                <label htmlFor="email">
                  Work Email <span>*</span>
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className={
                    errors.email
                      ? styles.inputError
                      : ""
                  }
                />

                {errors.email && (
                  <small className={styles.errorMessage}>
                    {errors.email}
                  </small>
                )}
              </div>

              {/* COMPANY */}
              <div className={styles.field}>
                <label htmlFor="company">
                  Company <span>*</span>
                </label>

                <input
                  id="company"
                  name="company"
                  type="text"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company name"
                  autoComplete="organization"
                  className={
                    errors.company
                      ? styles.inputError
                      : ""
                  }
                />

                {errors.company && (
                  <small className={styles.errorMessage}>
                    {errors.company}
                  </small>
                )}
              </div>

              {/* PHONE */}
              <div className={styles.field}>
                <label htmlFor="phone">
                  Phone Number <span>*</span>
                </label>

                <div
                  className={`${styles.phoneGroup} ${
                    errors.phone
                      ? styles.phoneGroupError
                      : ""
                  }`}
                >
                  <div
                    className={styles.countrySelectWrap}
                    ref={countryDropdownRef}
                  >
                    <button
                      type="button"
                      className={styles.countryButton}
                      onClick={() => {
                        setCountryDropdownOpen((open) => !open);
                        setCountrySearch("");
                      }}
                      onKeyDown={handleCountryTriggerKeyDown}
                      aria-label="Select country"
                      aria-haspopup="listbox"
                      aria-expanded={countryDropdownOpen}
                    >
                      <span className={styles.countryFlag}>
                        {selectedCountryData.flag}
                      </span>

                      <span className={styles.countryCode}>
                        {selectedCountryData.callingCode}
                      </span>

                      <span
                        className={styles.countryChevron}
                        aria-hidden="true"
                      >
                        {countryDropdownOpen ? "⌃" : "⌄"}
                      </span>
                    </button>

                    {countryDropdownOpen && (
                      <div
                        className={styles.countryDropdown}
                        role="listbox"
                        aria-label="Countries"
                      >
                        <div className={styles.countrySearch}>
                          <input
                            type="text"
                            value={countrySearch}
                            onChange={(event) =>
                              setCountrySearch(event.target.value)
                            }
                            onKeyDown={(event) => {
                              if (event.key === "Escape") {
                                event.preventDefault();
                                setCountryDropdownOpen(false);
                                setCountrySearch("");
                              }

                              if (
                                event.key === "Enter" &&
                                filteredCountries.length > 0
                              ) {
                                event.preventDefault();
                                selectCountry(filteredCountries[0]);
                              }
                            }}
                            placeholder="Search country or code..."
                            aria-label="Search country"
                            autoFocus
                          />
                        </div>

                        <div className={styles.countryList}>
                          {filteredCountries.length > 0 ? (
                            filteredCountries.map((country) => (
                              <button
                                key={country.code}
                                type="button"
                                role="option"
                                aria-selected={
                                  selectedCountry === country.code
                                }
                                className={`${styles.countryOption} ${
                                  selectedCountry === country.code
                                    ? styles.countryOptionActive
                                    : ""
                                }`}
                                onClick={() => selectCountry(country)}
                              >
                                <span className={styles.optionFlag}>
                                  {country.flag}
                                </span>

                                <span className={styles.optionName}>
                                  {country.name}
                                </span>

                                <span className={styles.optionCode}>
                                  {country.callingCode}
                                </span>
                              </button>
                            ))
                          ) : (
                            <div className={styles.noCountries}>
                              No country found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={getPhonePlaceholder()}
                    autoComplete="tel"
                    inputMode="tel"
                    className={styles.phoneInput}
                  />
                </div>

                <small className={styles.phoneHint}>
                  Select your country and enter your local
                  phone number.
                </small>

                {errors.phone && (
                  <small className={styles.errorMessage}>
                    {errors.phone}
                  </small>
                )}
              </div>

              {/* INTEREST */}
              <div
                className={`${styles.field} ${styles.fullWidth}`}
              >
                <label htmlFor="interest">
                  Area of Interest <span>*</span>
                </label>

                <select
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className={
                    errors.interest
                      ? styles.inputError
                      : ""
                  }
                >
                  <option value="">
                    Select an area
                  </option>
                  <option value="Identity & Access Management">
                    Identity & Access Management
                  </option>
                  <option value="Service Management">
                    Service Management
                  </option>
                  <option value="Endpoint Management & Security">
                    Endpoint Management & Security
                  </option>
                  <option value="IT Operations & Observability">
                    IT Operations & Observability
                  </option>
                  <option value="Security Information & Event Management">
                    Security Information & Event Management
                  </option>
                  <option value="IT Management for MSPs">
                    IT Management for MSPs
                  </option>
                  <option value="Product Demo">
                    Product Demo
                  </option>
                  <option value="General Inquiry">
                    General Inquiry
                  </option>
                </select>

                {errors.interest && (
                  <small className={styles.errorMessage}>
                    {errors.interest}
                  </small>
                )}
              </div>

              {/* MESSAGE */}
              <div
                className={`${styles.field} ${styles.fullWidth}`}
              >
                <label htmlFor="message">
                  How can we help? <span>*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us a little about your requirements..."
                  rows={6}
                  className={
                    errors.message
                      ? styles.inputError
                      : ""
                  }
                />

                {errors.message && (
                  <small className={styles.errorMessage}>
                    {errors.message}
                  </small>
                )}
              </div>
            </div>

            {successMessage && (
              <div
                className={styles.successMessage}
                role="status"
              >
                <span>✓</span>
                {successMessage}
              </div>
            )}

            {formError && (
              <div
                className={styles.formError}
                role="alert"
              >
                {formError}
              </div>
            )}

            <div className={styles.formFooter}>
              <p>
                By submitting this form, you agree to be
                contacted regarding your inquiry.
              </p>

              <button
                type="submit"
                className={styles.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className={styles.spinner} />
                    Sending...
                  </>
                ) : (
                  <>
                    Send inquiry
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* WHY CONNECT */}
      <section className={styles.connectSection}>
        <div className={styles.connectContainer}>
          <div className={styles.connectHeader}>
            <span className={styles.eyebrow}>
              WHY CONNECT WITH ITS
            </span>

            <h2>
              From the first conversation
              <span> to long-term support.</span>
            </h2>
          </div>

          <div className={styles.connectGrid}>
            <article className={styles.connectCard}>
              <div className={styles.connectNumber}>
                01
              </div>

              <div className={styles.connectIcon}>
                <svg
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <circle cx="24" cy="24" r="15" />
                  <path d="M24 14v10l7 5" />
                  <path d="M8 24h4" />
                  <path d="M36 24h4" />
                </svg>
              </div>

              <h3>Practical guidance</h3>

              <p>
                Clear recommendations focused on your
                business requirements rather than unnecessary
                complexity.
              </p>
            </article>

            <article className={styles.connectCard}>
              <div className={styles.connectNumber}>
                02
              </div>

              <div className={styles.connectIcon}>
                <svg
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <rect
                    x="8"
                    y="10"
                    width="32"
                    height="24"
                    rx="4"
                  />
                  <path d="M16 39h16" />
                  <path d="M24 34v5" />
                  <path d="M16 18h16" />
                  <path d="M16 24h8" />
                  <path d="M28 24h4" />
                </svg>
              </div>

              <h3>Technology expertise</h3>

              <p>
                Experienced guidance across IT management,
                security, endpoint, service, and operations
                environments.
              </p>
            </article>

            <article className={styles.connectCard}>
              <div className={styles.connectNumber}>
                03
              </div>

              <div className={styles.connectIcon}>
                <svg
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path d="M10 25a14 14 0 0 1 28 0" />
                  <path d="M10 25v7a4 4 0 0 0 4 4h3V25h-7z" />
                  <path d="M38 25v7a4 4 0 0 1-4 4h-3V25h7z" />
                  <path d="M31 39h-7" />
                </svg>
              </div>

              <h3>Ongoing partnership</h3>

              <p>
                Support that continues beyond deployment as
                your environment and business needs evolve.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className={styles.locationSection}>
        <div className={styles.locationContainer}>
          <div className={styles.locationContent}>
            <span className={styles.eyebrow}>
              OUR LOCATION
            </span>

            <h2>
              Based in
              <span> San Antonio.</span>
            </h2>

            <p>
              Our team is based in San Antonio, Texas, serving
              organizations with IT management and technology
              requirements across locations.
            </p>

            <div className={styles.locationInfo}>
              <div className={styles.locationIcon}>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>

              <div>
                <strong>San Antonio, Texas</strong>
                <span>United States</span>
              </div>
            </div>
          </div>

          <div className={styles.locationMap}>
            <div className={styles.mapGrid} />

            <div className={styles.cityPin}>
              <div className={styles.pinPulse} />
              <div className={styles.pinDot} />
            </div>

            <div className={styles.cityLabel}>
              <span>ITS</span>
              <strong>San Antonio</strong>
              <small>Texas, USA</small>
            </div>

            <div className={styles.mapCoordinates}>
              <span>USA</span>
              <span>29.42° N</span>
              <span>98.49° W</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <div>
            <span className={styles.ctaEyebrow}>
              HAVE AN IT CHALLENGE?
            </span>

            <h2>
              Let&apos;s talk about
              <span> what&apos;s next.</span>
            </h2>
          </div>

          <a
            href="mailto:hello@its.com"
            className={styles.ctaButton}
          >
            Contact our team
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}