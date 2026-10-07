"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import {
  useParams,
} from "next/navigation";

import Link from "next/link";

import emailjs from "@emailjs/browser";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

import styles from "./SolutionProductsPage.module.css";

import {
  getCountryCallingCode,
  isValidPhoneNumber,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";

import {
  solutionData,
} from "./data/solutionData";

import {
  getCountryName,
} from "./constants/countries";

import ProductSidebar from "./components/ProductSidebar";
import ProductDetails from "./components/ProductDetails";
import RequestCallForm from "./components/RequestCallForm";

type RequestStatus =
  | "idle"
  | "submitting"
  | "success"
  | "error";

export default function SolutionProductsPage() {
  const params = useParams();

  const slug =
    typeof params.slug === "string"
      ? params.slug
      : Array.isArray(params.slug)
        ? params.slug[0]
        : "";

  const solution = solutionData[slug];

  if (!solution) {
    return (
      <>
        <Navbar />

        <main className={styles.notFound}>
          <div>
            <span
              className={styles.eyebrow}
            >
              SOLUTION
            </span>

            <h1>
              Solution not found
            </h1>

            <p>
              The solution you are
              looking for could not be
              found.
            </p>

            <Link
              href="/solutions"
              className={styles.backButton}
            >
              ← Back to Solutions
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <SolutionProductsContent
        solution={solution}
      />

      <Footer />
    </>
  );
}

function SolutionProductsContent({
  solution,
}: {
  solution: (typeof solutionData)[string];
}) {
  const [
    selectedProductId,
    setSelectedProductId,
  ] = useState(
    solution.products[0]?.id ?? ""
  );

  const [
    showRequestForm,
    setShowRequestForm,
  ] = useState(false);

  const [
    requestStatus,
    setRequestStatus,
  ] = useState<RequestStatus>("idle");

  const [
    countryCode,
    setCountryCode,
  ] = useState<CountryCode>("US");

  const [formValues, setFormValues] =
    useState({
      name: "",
      email: "",
      phone: "",
    });

  const [
    emailError,
    setEmailError,
  ] = useState("");

  const [
    phoneError,
    setPhoneError,
  ] = useState("");

  const selectedProduct =
    solution.products.find(
      (product) =>
        product.id ===
        selectedProductId
    ) ?? solution.products[0];

  if (!selectedProduct) {
    return (
      <main className={styles.notFound}>
        <div>
          <h1>
            No products available
          </h1>

          <Link
            href="/solutions"
            className={styles.backButton}
          >
            ← Back to Solutions
          </Link>
        </div>
      </main>
    );
  }

  const validateEmail = (
    email: string
  ) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(
      email.trim()
    );
  };

  const validatePhone = (
    phone: string,
    country: CountryCode
  ) => {
    if (!phone.trim()) {
      return false;
    }

    try {
      return isValidPhoneNumber(
        phone,
        country
      );
    } catch {
      return false;
    }
  };

  const resetForm = () => {
    setFormValues({
      name: "",
      email: "",
      phone: "",
    });

    setEmailError("");
    setPhoneError("");
    setCountryCode("US");
  };

  const handleProductChange = (
    productId: string
  ) => {
    setSelectedProductId(productId);

    setShowRequestForm(false);
    setRequestStatus("idle");

    resetForm();
  };

  const handleRequestCall = () => {
    setRequestStatus("idle");

    resetForm();

    setShowRequestForm(true);
  };

  const handleCloseRequest = () => {
    setShowRequestForm(false);
    setRequestStatus("idle");

    resetForm();
  };

  const handleNameChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;

    setFormValues((prev) => ({
      ...prev,
      name: value,
    }));
  };

  const handleEmailChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;

    setFormValues((prev) => ({
      ...prev,
      email: value,
    }));

    if (!value.trim()) {
      setEmailError("");
      return;
    }

    if (!validateEmail(value)) {
      setEmailError(
        "Please enter a valid email address."
      );
    } else {
      setEmailError("");
    }
  };

  const handlePhoneChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const value =
      event.target.value.replace(
        /\D/g,
        ""
      );

    setFormValues((prev) => ({
      ...prev,
      phone: value,
    }));

    if (!value) {
      setPhoneError("");
      return;
    }

    if (
      !validatePhone(
        value,
        countryCode
      )
    ) {
      setPhoneError(
        `Please enter a valid ${getCountryName(
          countryCode
        )} phone number.`
      );
    } else {
      setPhoneError("");
    }
  };

  const handleCountryChange = (
    event: ChangeEvent<HTMLSelectElement>
  ) => {
    const newCountry =
      event.target.value as CountryCode;

    setCountryCode(newCountry);

    setFormValues((prev) => ({
      ...prev,
      phone: "",
    }));

    setPhoneError("");
  };

  const isFormValid =
    formValues.name.trim().length >
      0 &&
    validateEmail(
      formValues.email
    ) &&
    validatePhone(
      formValues.phone,
      countryCode
    );

  const handleSubmitRequest = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!isFormValid) {
      setRequestStatus("error");
      return;
    }

    setRequestStatus("submitting");

    const name =
      formValues.name.trim();

    const email =
      formValues.email.trim();

    const phone =
      formValues.phone.trim();

    if (!validateEmail(email)) {
      setEmailError(
        "Please enter a valid email address."
      );

      setRequestStatus("error");
      return;
    }

    if (
      !validatePhone(
        phone,
        countryCode
      )
    ) {
      setPhoneError(
        `Please enter a valid ${getCountryName(
          countryCode
        )} phone number.`
      );

      setRequestStatus("error");
      return;
    }

    const phoneNumber =
      parsePhoneNumberFromString(
        phone,
        countryCode
      );

    if (
      !phoneNumber ||
      !phoneNumber.isValid()
    ) {
      setPhoneError(
        `Please enter a valid ${getCountryName(
          countryCode
        )} phone number.`
      );

      setRequestStatus("error");
      return;
    }

    try {
      await emailjs.send(
        process.env
          .NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env
          .NEXT_PUBLIC_EMAILJS_REQUESTPRODUCTCALL_TEMPLATE_ID!,
        {
          request_type:
            "Request a Call",

          product:
            selectedProduct.name,

          name,

          email,

          phone:
            phoneNumber.number,

          country:
            getCountryName(
              countryCode
            ),

          country_code:
            `+${getCountryCallingCode(
              countryCode
            )}`,
        },
        {
          publicKey:
            process.env
              .NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        }
      );

      setRequestStatus("success");

      setTimeout(() => {
        setShowRequestForm(false);
        setRequestStatus("idle");

        resetForm();
      }, 2500);
    } catch (error) {
      console.error(
        "Request a Call submission failed:",
        error
      );

      setRequestStatus("error");
    }
  };

  return (
    <main className={styles.page}>
      {/* HEADER */}
      <section className={styles.header}>
        <div
          className={
            styles.headerInner
          }
        >
          <Link
            href="/solutions"
            className={styles.backButton}
          >
            ← Back to Solutions
          </Link>

          <span
            className={styles.eyebrow}
          >
            SOLUTIONS
          </span>

          <h1>{solution.title}</h1>

          <p>
            {solution.description}
          </p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        className={
          styles.productsSection
        }
      >
        <div
          className={
            styles.productsLayout
          }
        >
          <ProductSidebar
            products={solution.products}
            selectedProductId={
              selectedProduct.id
            }
            onProductChange={
              handleProductChange
            }
          />

          <div
            className={
              styles.productDetails
            }
          >
            <ProductDetails
              product={selectedProduct}
              blurred={
                showRequestForm
              }
              onRequestCall={
                handleRequestCall
              }
            />

            {showRequestForm && (
              <RequestCallForm
                product={
                  selectedProduct
                }
                status={
                  requestStatus
                }
                countryCode={
                  countryCode
                }
                formValues={
                  formValues
                }
                emailError={
                  emailError
                }
                phoneError={
                  phoneError
                }
                isFormValid={
                  isFormValid
                }
                onClose={
                  handleCloseRequest
                }
                onSubmit={
                  handleSubmitRequest
                }
                onNameChange={
                  handleNameChange
                }
                onEmailChange={
                  handleEmailChange
                }
                onPhoneChange={
                  handlePhoneChange
                }
                onCountryChange={
                  handleCountryChange
                }
              />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}