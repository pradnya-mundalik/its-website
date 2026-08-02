import styles from "./QuoteForm.module.css";

export default function QuoteForm() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>

        <h2>Request a Quote</h2>

        <p>
          Tell us about your requirements and we'll get back to you
          with the right solution.
        </p>

        <form className={styles.form}>

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="text"
            placeholder="Company Name"
          />

          <select>
            <option>Select Product</option>
            <option>ServiceDesk Plus</option>
            <option>Endpoint Central</option>
            <option>OpManager</option>
            <option>ADManager Plus</option>
            <option>Log360</option>
            <option>PAM360</option>
          </select>

          <textarea
            rows={5}
            placeholder="Tell us about your requirement..."
          />

          <button type="submit">
            Request Quote
          </button>

        </form>

      </div>
    </section>
  );
}