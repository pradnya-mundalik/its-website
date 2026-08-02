import Button from "../ui/Button/Button";
import styles from "./AIAssistant.module.css";

export default function AIAssistant() {
  return (
    <section id="ai" className={styles.section}>
      <div className={styles.container}>

        <div className={styles.left}>
          <span className={styles.badge}>24×7 AI Support</span>

          <h2>Need Help Choosing the Right Solution?</h2>

          <p>
            Our AI Assistant can answer common questions about
            ManageEngine products and help you identify the best
            solution before scheduling a live demo.
          </p>

          <Button text="Chat with AI" />
        </div>

        <div className={styles.right}>
          <div className={styles.chatbox}>
            🤖 AI Assistant
          </div>
        </div>

      </div>
    </section>
  );
}