import type {
  ChangeEvent,
  FormEvent,
} from "react";

import {
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";

import styles from "../SolutionProductsPage.module.css";

import type { Product } from "../../../../data/solutionData";
import { countries } from "../constants/countries";

type RequestStatus =
  | "idle"
  | "submitting"
  | "success"
  | "error";

type FormValues = {
  name: string;
  email: string;
  phone: string;
};

type RequestCallFormProps = {
  product: Product;
  status: RequestStatus;
  countryCode: CountryCode;
  formValues: FormValues;
  emailError: string;
  phoneError: string;
  isFormValid: boolean;

  onClose: () => void;

  onSubmit: (
    event: FormEvent<HTMLFormElement>
  ) => void;

  onNameChange: (
    event: ChangeEvent<HTMLInputElement>
  ) => void;

  onEmailChange: (
    event: ChangeEvent<HTMLInputElement>
  ) => void;

  onPhoneChange: (
    event: ChangeEvent<HTMLInputElement>
  ) => void;

  onCountryChange: (
    event: ChangeEvent<HTMLSelectElement>
  ) => void;
};

export default function RequestCallForm({
  product,
  status,
  countryCode,
  formValues,
  emailError,
  phoneError,
  isFormValid,
  onClose,
  onSubmit,
  onNameChange,
  onEmailChange,
  onPhoneChange,
  onCountryChange,
}: RequestCallFormProps) {
  return (
    <div className={styles.requestOverlay}>
      {status === "success" ? (
        <div className={styles.successState}>
          <div className={styles.successIcon}>
            ✓
          </div>

          <h2>Thanks!</h2>

          <p>
            We'll connect with you shortly.
          </p>
        </div>
      ) : (
        <form
          className={styles.requestForm}
          onSubmit={onSubmit}
        >
          <button
            type="button"
            className={styles.formClose}
            onClick={onClose}
            aria-label="Close request form"
          >
            ×
          </button>

          <span className={styles.formLabel}>
            REQUEST A CALL
          </span>

          <h2>
            Need help with{" "}
            <strong>{product.name}</strong>?
          </h2>

          <p>
            Share your details and our team
            will get in touch with you
            shortly.
          </p>

          <div className={styles.formFields}>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              autoComplete="name"
              required
              value={formValues.name}
              onChange={onNameChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Business email"
              autoComplete="email"
              required
              value={formValues.email}
              onChange={onEmailChange}
            />

            {emailError && (
              <p className={styles.formError}>
                {emailError}
              </p>
            )}

            <div className={styles.phoneRow}>
              <select
                className={styles.countrySelect}
                value={countryCode}
                onChange={onCountryChange}
                aria-label="Country"
              >
                {countries.map((country) => (
                  <option
                    key={country}
                    value={country}
                  >
                    {country} +
                    {getCountryCallingCode(
                      country
                    )}
                  </option>
                ))}
              </select>

              <input
                className={styles.phoneInput}
                type="tel"
                name="phone"
                placeholder="Phone number"
                autoComplete="tel"
                required
                value={formValues.phone}
                onChange={onPhoneChange}
              />
            </div>

            {phoneError && (
              <p className={styles.formError}>
                {phoneError}
              </p>
            )}
          </div>

          {status === "error" &&
            !emailError &&
            !phoneError && (
              <p className={styles.formError}>
                Something went wrong. Please try
                again.
              </p>
            )}

          <button
            type="submit"
            className={styles.formSubmit}
            disabled={
              !isFormValid ||
              status === "submitting"
            }
          >
            {status === "submitting"
              ? "Sending..."
              : "Request a Call"}
          </button>
        </form>
      )}
    </div>
  );
}