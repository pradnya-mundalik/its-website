"use client";

import {
  FormEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import emailjs from "@emailjs/browser";

import {
  CountryCode,
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
  parsePhoneNumber,
} from "libphonenumber-js";

import styles from "./ContactUs.module.css";
import { useNavigation } from "@/context/NavigationContext";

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

const initialForm: FormData = {
  name: "",
  email: "",
  company: "",
  phone: "",
  interest: "",
  message: "",
};

const getFlagEmoji = (countryCode: string) =>
  countryCode
    .toUpperCase()
    .replace(/./g, (char) =>
      String.fromCodePoint(
        127397 + char.charCodeAt(0)
      )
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
  .sort((a, b) =>
    a.name.localeCompare(b.name)
  );

export default function ContactUs() {
  const {
    scrollToConversation,
    setScrollToConversation,
  } = useNavigation();

  /*
   * IMPORTANT:
   * Read the navigation state during the initial render.
   *
   * This allows us to hide the page before the browser
   * paints it when arriving from "Talk to us".
   */
  const [
    isConversationNavigation,
    setIsConversationNavigation,
  ] = useState(scrollToConversation);

  const [formData, setFormData] =
    useState<FormData>(initialForm);

  const [selectedCountry, setSelectedCountry] =
    useState<CountryCode>("US");

  const [errors, setErrors] =
    useState<FormErrors>({});

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [successMessage, setSuccessMessage] =
    useState("");

  const [formError, setFormError] =
    useState("");

  const [countrySearch, setCountrySearch] =
    useState("");

  const [countryDropdownOpen, setCountryDropdownOpen] =
    useState(false);

  const countryDropdownRef =
    useRef<HTMLDivElement>(null);

  const selectedCountryData =
    countries.find(
      (country) =>
        country.code === selectedCountry
    ) ||
    countries.find(
      (country) => country.code === "US"
    )!;

  /*
   * Navigate to the conversation section BEFORE
   * the browser paints the page.
   *
   * This removes the visible hero flash.
   */
  useLayoutEffect(() => {
    if (!scrollToConversation) {
      return;
    }

    const section =
      document.getElementById("conversation");

    if (!section) {
      setScrollToConversation(false);
      setIsConversationNavigation(false);
      return;
    }

    const navbarOffset = 88;

    const top =
      section.getBoundingClientRect().top +
      window.scrollY -
      navbarOffset;

    window.scrollTo({
      top,
      behavior: "auto",
    });

    setScrollToConversation(false);
    setIsConversationNavigation(false);
  }, [
    scrollToConversation,
    setScrollToConversation,
  ]);

  /*
   * Close country dropdown when clicking outside.
   */
  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setCountryDropdownOpen(false);
        setCountrySearch("");
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  /*
   * Filter countries.
   */
  const filteredCountries = countries
    .filter((country) => {
      const search =
        countrySearch.trim().toLowerCase();

      if (!search) {
        return true;
      }

      return (
        country.name
          .toLowerCase()
          .includes(search) ||
        country.code
          .toLowerCase()
          .includes(search) ||
        country.callingCode.includes(search)
      );
    })
    .sort((a, b) => {
      const search =
        countrySearch.trim().toLowerCase();

      if (!search) {
        return a.name.localeCompare(b.name);
      }

      const aStarts =
        a.name
          .toLowerCase()
          .startsWith(search) ||
        a.code
          .toLowerCase()
          .startsWith(search) ||
        a.callingCode === search ||
        a.callingCode === `+${search}`;

      const bStarts =
        b.name
          .toLowerCase()
          .startsWith(search) ||
        b.code
          .toLowerCase()
          .startsWith(search) ||
        b.callingCode === search ||
        b.callingCode === `+${search}`;

      if (aStarts !== bStarts) {
        return aStarts ? -1 : 1;
      }

      return a.name.localeCompare(b.name);
    });

  /*
   * Country selection.
   */
  const selectCountry = (
    country: CountryOption
  ) => {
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

  /*
   * Keyboard support for country selector.
   */
  const handleCountryTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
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

  /*
   * Form input changes.
   */
  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement |
        HTMLTextAreaElement |
        HTMLSelectElement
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

  /*
   * Country-specific phone placeholders.
   */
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

  /*
   * Form validation.
   */
  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    const name = formData.name.trim();
    const email = formData.email.trim();
    const company = formData.company.trim();
    const phone = formData.phone.trim();
    const interest = formData.interest.trim();
    const message = formData.message.trim();

    if (!name) {
      newErrors.name =
        "Please enter your name.";
    } else if (name.length < 2) {
      newErrors.name =
        "Name must be at least 2 characters.";
    }

    if (!email) {
      newErrors.email =
        "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
    ) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    if (!company) {
      newErrors.company =
        "Please enter your company name.";
    }

    if (!phone) {
      newErrors.phone =
        "Please enter your phone number.";
    } else {
      try {
        const validPhone =
          isValidPhoneNumber(
            phone,
            selectedCountry
          );

        if (!validPhone) {
          newErrors.phone = `Please enter a valid ${selectedCountryData.name} phone number.`;
        }
      } catch {
        newErrors.phone =
          "Please enter a valid phone number.";
      }
    }

    if (!interest) {
      newErrors.interest =
        "Please select an area of interest.";
    }

    if (!message) {
      newErrors.message =
        "Please tell us how we can help.";
    } else if (message.length < 10) {
      newErrors.message =
        "Please provide a little more detail.";
    }

    return newErrors;
  };

  /*
   * Submit form through EmailJS.
   */
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setSuccessMessage("");
    setFormError("");

    const validationErrors =
      validateForm();

    if (
      Object.keys(validationErrors).length > 0
    ) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const serviceId =
      process.env
        .NEXT_PUBLIC_EMAILJS_SERVICE_ID;

    const templateId =
      process.env
        .NEXT_PUBLIC_EMAILJS_CONTACTUS_TEMPLATE_ID ||
      process.env
        .NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    const publicKey =
      process.env
        .NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (
      !serviceId ||
      !templateId ||
      !publicKey
    ) {
      setFormError(
        "Email service is not configured. Please try again later."
      );

      setIsSubmitting(false);
      return;
    }

    let fullPhoneNumber = "";

    try {
      const parsedPhone =
        parsePhoneNumber(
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

      fullPhoneNumber =
        parsedPhone.number;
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
          interest:
            formData.interest.trim(),
          message:
            formData.message.trim(),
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
      console.error(
        "EmailJS submission failed:",
        error
      );

      setFormError(
        "Something went wrong while sending your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main
      className={`${styles.page} ${
        isConversationNavigation
          ? styles.initialConversationNavigation
          : ""
      }`}
    >
      {/* =====================================================
          HERO
      ====================================================== */}

      <section
        className={styles.heroSection}
        aria-labelledby="contact-hero-title"
      >
        <div className={styles.heroGlow} />

        <div className={styles.heroContainer}>
          {/* LEFT */}
          <div className={styles.heroContent}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              GET IN TOUCH
            </div>

            <h1 id="contact-hero-title">
              Let&apos;s build a
              <span> smarter IT tomorrow.</span>
            </h1>

            <p className={styles.heroDescription}>
              Whether you&apos;re planning a new IT
              initiative, modernizing your
              environment, or looking for better
              ways to manage your technology, our
              team is ready to help.
            </p>

            <div className={styles.contactCards}>
              {/* EMAIL */}
              <a
                href="mailto:hello@its.com"
                className={styles.contactCard}
              >
                <div
                  className={styles.contactCardIcon}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M4 6h16v12H4z" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </div>

                <div>
                  <span>Email us</span>
                  <strong>
                    hello@its.com
                  </strong>
                </div>

                <span
                  className={styles.cardArrow}
                >
                  ↗
                </span>
              </a>

              {/* PHONE */}
              <a
                href="tel:+10000000000"
                className={styles.contactCard}
              >
                <div
                  className={styles.contactCardIcon}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M6 3h4l2 5-2.5 1.8a15 15 0 0 0 4.7 4.7L16 12l5 2v4c0 1.1-.9 2-2 2C10.7 20 4 13.3 4 5a2 2 0 0 1 2-2z" />
                  </svg>
                </div>

                <div>
                  <span>Call us</span>
                  <strong>
                    +1 (000) 000-0000
                  </strong>
                </div>

                <span
                  className={styles.cardArrow}
                >
                  ↗
                </span>
              </a>

              {/* LOCATION */}
              <div className={styles.contactCard}>
                <div
                  className={styles.contactCardIcon}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z" />
                    <circle
                      cx="12"
                      cy="9"
                      r="2.5"
                    />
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

          {/* RIGHT TECHNOLOGY VISUAL */}
          <div
            className={styles.technologyVisual}
            aria-hidden="true"
          >
            <div className={styles.visualGlow} />

            <div className={styles.visualGrid} />

            <div className={styles.visualHeader}>
              <span className={styles.liveDot} />
              ENTERPRISE IT
            </div>

            {/* Connection lines */}
            <div
              className={`${styles.connectionLine} ${styles.lineOne}`}
            />
            <div
              className={`${styles.connectionLine} ${styles.lineTwo}`}
            />
            <div
              className={`${styles.connectionLine} ${styles.lineThree}`}
            />
            <div
              className={`${styles.connectionLine} ${styles.lineFour}`}
            />

            {/* Central node */}
            <div className={styles.centralNode}>
              <div className={styles.centralNodeInner}>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 3v4" />
                  <path d="M12 17v4" />
                  <path d="M3 12h4" />
                  <path d="M17 12h4" />
                  <rect
                    x="7"
                    y="7"
                    width="10"
                    height="10"
                    rx="2"
                  />
                </svg>
              </div>
            </div>

            {/* Identity */}
            <div
              className={`${styles.techNode} ${styles.identityNode}`}
            >
              <div
                className={styles.nodeIcon}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="8"
                    r="3"
                  />
                  <path d="M5 21c.7-4 3-6 7-6s6.3 2 7 6" />
                </svg>
              </div>

              <div>
                <strong>Identity</strong>
                <span>Access</span>
              </div>
            </div>

            {/* Security */}
            <div
              className={`${styles.techNode} ${styles.securityNode}`}
            >
              <div
                className={styles.nodeIcon}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 3 5 6v5c0 4.5 2.8 8.4 7 10 4.2-1.6 7-5.5 7-10V6l-7-3z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>

              <div>
                <strong>Security</strong>
                <span>Protection</span>
              </div>
            </div>

            {/* Cloud */}
            <div
              className={`${styles.techNode} ${styles.cloudNode}`}
            >
              <div
                className={styles.nodeIcon}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M7 18h10a4 4 0 0 0 .4-8A5.5 5.5 0 0 0 7 11a3.5 3.5 0 0 0 0 7z" />
                </svg>
              </div>

              <div>
                <strong>Cloud</strong>
                <span>Operations</span>
              </div>
            </div>

            {/* Automation */}
            <div
              className={`${styles.techNode} ${styles.automationNode}`}
            >
              <div
                className={styles.nodeIcon}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 3v5" />
                  <path d="M12 16v5" />
                  <path d="M3 12h5" />
                  <path d="M16 12h5" />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                  />
                </svg>
              </div>

              <div>
                <strong>Automation</strong>
                <span>Efficiency</span>
              </div>
            </div>

            <div className={styles.visualFooter}>
              <span>CONNECTED</span>
              <span>SECURE</span>
              <span>SCALABLE</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          START A CONVERSATION
      ====================================================== */}

      <section
        id="conversation"
        className={styles.conversationSection}
        aria-labelledby="conversation-title"
      >
        <div className={styles.conversationContainer}>
          {/* INTRO */}
          <div className={styles.formIntro}>
            <div className={styles.eyebrow}>
              <span
                className={styles.eyebrowDot}
              />
              START A CONVERSATION
            </div>

            <h2 id="conversation-title">
              Tell us what you&apos;re
              <span> working on.</span>
            </h2>

            <p>
              Share a few details about your
              requirements and our team will
              connect with you to understand your
              needs and discuss the right approach.
            </p>

            <div className={styles.formTrust}>
              <div className={styles.trustItem}>
                <span>✓</span>
                Enterprise-focused
              </div>

              <div className={styles.trustItem}>
                <span>✓</span>
                Expert guidance
              </div>

              <div className={styles.trustItem}>
                <span>✓</span>
                No obligation
              </div>
            </div>
          </div>

          {/* FORM */}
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
                  <small
                    className={
                      styles.errorMessage
                    }
                  >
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
                  <small
                    className={
                      styles.errorMessage
                    }
                  >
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
                  <small
                    className={
                      styles.errorMessage
                    }
                  >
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
                    className={
                      styles.countrySelectWrap
                    }
                    ref={countryDropdownRef}
                  >
                    <button
                      type="button"
                      className={
                        styles.countryButton
                      }
                      onClick={() => {
                        setCountryDropdownOpen(
                          (open) => !open
                        );
                        setCountrySearch("");
                      }}
                      onKeyDown={
                        handleCountryTriggerKeyDown
                      }
                      aria-label="Select country"
                      aria-haspopup="listbox"
                      aria-expanded={
                        countryDropdownOpen
                      }
                    >
                      <span
                        className={
                          styles.countryFlag
                        }
                      >
                        {
                          selectedCountryData.flag
                        }
                      </span>

                      <span
                        className={
                          styles.countryCode
                        }
                      >
                        {
                          selectedCountryData.callingCode
                        }
                      </span>

                      <span
                        className={
                          styles.countryChevron
                        }
                      >
                        {countryDropdownOpen
                          ? "⌃"
                          : "⌄"}
                      </span>
                    </button>

                    {countryDropdownOpen && (
                      <div
                        className={
                          styles.countryDropdown
                        }
                        role="listbox"
                        aria-label="Countries"
                      >
                        <div
                          className={
                            styles.countrySearch
                          }
                        >
                          <input
                            type="text"
                            value={
                              countrySearch
                            }
                            onChange={(event) =>
                              setCountrySearch(
                                event.target.value
                              )
                            }
                            onKeyDown={(event) => {
                              if (
                                event.key ===
                                "Escape"
                              ) {
                                event.preventDefault();

                                setCountryDropdownOpen(
                                  false
                                );

                                setCountrySearch(
                                  ""
                                );
                              }

                              if (
                                event.key ===
                                  "Enter" &&
                                filteredCountries.length >
                                  0
                              ) {
                                event.preventDefault();

                                selectCountry(
                                  filteredCountries[0]
                                );
                              }
                            }}
                            placeholder="Search country or code..."
                            aria-label="Search country"
                            autoFocus
                          />
                        </div>

                        <div
                          className={
                            styles.countryList
                          }
                        >
                          {filteredCountries.length >
                          0 ? (
                            filteredCountries.map(
                              (country) => (
                                <button
                                  key={
                                    country.code
                                  }
                                  type="button"
                                  role="option"
                                  aria-selected={
                                    selectedCountry ===
                                    country.code
                                  }
                                  className={`${styles.countryOption} ${
                                    selectedCountry ===
                                    country.code
                                      ? styles.countryOptionActive
                                      : ""
                                  }`}
                                  onClick={() =>
                                    selectCountry(
                                      country
                                    )
                                  }
                                >
                                  <span
                                    className={
                                      styles.optionFlag
                                    }
                                  >
                                    {
                                      country.flag
                                    }
                                  </span>

                                  <span
                                    className={
                                      styles.optionName
                                    }
                                  >
                                    {
                                      country.name
                                    }
                                  </span>

                                  <span
                                    className={
                                      styles.optionCode
                                    }
                                  >
                                    {
                                      country.callingCode
                                    }
                                  </span>
                                </button>
                              )
                            )
                          ) : (
                            <div
                              className={
                                styles.noCountries
                              }
                            >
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
                    className={
                      styles.phoneInput
                    }
                  />
                </div>

                <small
                  className={styles.phoneHint}
                >
                  Select your country and enter
                  your local phone number.
                </small>

                {errors.phone && (
                  <small
                    className={
                      styles.errorMessage
                    }
                  >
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
                  <small
                    className={
                      styles.errorMessage
                    }
                  >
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
                  <small
                    className={
                      styles.errorMessage
                    }
                  >
                    {errors.message}
                  </small>
                )}
              </div>
            </div>

            {/* SUCCESS */}
            {successMessage && (
              <div
                className={
                  styles.successMessage
                }
                role="status"
              >
                <span>✓</span>
                {successMessage}
              </div>
            )}

            {/* ERROR */}
            {formError && (
              <div
                className={styles.formError}
                role="alert"
              >
                {formError}
              </div>
            )}

            {/* FOOTER */}
            <div className={styles.formFooter}>
              <p>
                By submitting this form, you
                agree to be contacted regarding
                your inquiry.
              </p>

              <button
                type="submit"
                className={
                  styles.submitButton
                }
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span
                      className={
                        styles.spinner
                      }
                    />

                    Sending...
                  </>
                ) : (
                  <>
                    Send inquiry
                    <span aria-hidden="true">
                      →
                    </span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}