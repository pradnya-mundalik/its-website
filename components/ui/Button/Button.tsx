import styles from "./Button.module.css";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function Button({ text, href, onClick }: ButtonProps) {
  if (href) {
    return (
      <a href={href} className={styles.button}>
        {text}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={styles.button}>
      {text}
    </button>
  );
}