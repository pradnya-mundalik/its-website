"use client";

import Link from "next/link";
import styles from "./Hero.module.css";
import { useNavigation } from "@/context/NavigationContext";
import { useRouter } from "next/navigation";
import Button from "../ui/Button/Button";

export default function Hero() {
  const { setScrollToConversation } = useNavigation();
  const router = useRouter();

  const handleTalkToUs = () => {
    setScrollToConversation(true);
    router.push("/contact-us");
  };

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Enterprise IT Solutions
          </div>

          <h1 className={styles.title}>
            Simplify IT.
            <br />
            <span>Strengthen</span>
            <br />
            your business.
          </h1>

          <p className={styles.description}>
            We help organizations build, manage, and secure their IT
            environment with practical solutions designed around their
            business needs.
          </p>

          <div className={styles.actions}>
            <Button
              text="Talk to us"
              onClick={handleTalkToUs}
            />

            <Link
              href="/solutions"
              className={styles.secondaryButton}
            >
              Explore solutions
              <span>↗</span>
            </Link>
          </div>

          <div className={styles.heroNote}>
            <span className={styles.noteLine} />
            <p>Technology that works around your business.</p>
          </div>
        </div>

        <div
          className={styles.visual}
          aria-label="Connected enterprise IT infrastructure illustration"
        >
          <div className={styles.visualGlow} />

          <svg
            className={styles.networkIllustration}
            viewBox="0 0 620 540"
            role="img"
            aria-labelledby="heroVisualTitle heroVisualDescription"
          >
            <title id="heroVisualTitle">
              Connected enterprise IT infrastructure
            </title>

            <desc id="heroVisualDescription">
              An abstract illustration of connected cloud systems,
              servers, endpoints, and network infrastructure.
            </desc>

            <defs>
              <linearGradient
                id="panelGradient"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#eaf3f8" />
              </linearGradient>

              <linearGradient
                id="blueGradient"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#2f8fbd" />
                <stop offset="100%" stopColor="#123b5d" />
              </linearGradient>
            </defs>

            {/* Background connection structure */}
            <g className={styles.backgroundLines}>
              <path d="M40 105 H190 L260 175" />
              <path d="M420 80 L510 145 V240" />
              <path d="M80 390 L170 320 H245" />
              <path d="M390 410 H510 L570 350" />
              <path d="M285 50 V120" />
              <path d="M285 420 V490" />
            </g>

            {/* Main network connections */}
            <g className={styles.connectionLines}>
              <path d="M310 180 L180 115" />
              <path d="M310 180 L450 115" />
              <path d="M310 180 L310 300" />
              <path d="M310 300 L170 385" />
              <path d="M310 300 L450 385" />
              <path d="M310 300 L310 440" />
            </g>

            {/* Cloud */}
            <g className={styles.cloudGroup}>
              <path
                d="M236 115 C236 91 255 72 279 72 C296 72 310 82 317 96 C326 89 338 85 351 85 C377 85 398 106 398 132 C398 136 398 140 397 144 H250 C242 136 236 126 236 115Z"
                fill="url(#panelGradient)"
                stroke="#b9d1df"
                strokeWidth="2"
              />

              <path
                d="M282 108 L317 94 L352 108"
                fill="none"
                stroke="#2f8fbd"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M317 94 V126"
                fill="none"
                stroke="#2f8fbd"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Main server / infrastructure node */}
            <g className={styles.mainNode}>
              <rect
                x="230"
                y="175"
                width="160"
                height="125"
                rx="18"
                fill="url(#blueGradient)"
              />

              <rect
                x="250"
                y="195"
                width="120"
                height="74"
                rx="10"
                fill="#0b2d46"
                opacity="0.8"
              />

              <rect
                x="270"
                y="214"
                width="80"
                height="7"
                rx="3.5"
                fill="#8bd4ee"
              />

              <rect
                x="270"
                y="231"
                width="56"
                height="7"
                rx="3.5"
                fill="#5fa9ca"
              />

              <rect
                x="270"
                y="248"
                width="68"
                height="7"
                rx="3.5"
                fill="#5fa9ca"
              />

              <circle
                cx="310"
                cy="285"
                r="5"
                fill="#bcecf7"
              />
            </g>

            {/* Left endpoint */}
            <g className={styles.endpointNode}>
              <rect
                x="105"
                y="65"
                width="112"
                height="82"
                rx="14"
                fill="#ffffff"
                stroke="#c5dbe6"
                strokeWidth="2"
              />

              <rect
                x="121"
                y="80"
                width="80"
                height="48"
                rx="7"
                fill="#eaf3f8"
              />

              <path
                d="M143 139 H179"
                stroke="#9bb9c9"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>

            {/* Right endpoint */}
            <g className={styles.endpointNode}>
              <rect
                x="405"
                y="65"
                width="112"
                height="82"
                rx="14"
                fill="#ffffff"
                stroke="#c5dbe6"
                strokeWidth="2"
              />

              <rect
                x="421"
                y="80"
                width="80"
                height="48"
                rx="7"
                fill="#eaf3f8"
              />

              <circle
                cx="461"
                cy="104"
                r="14"
                fill="none"
                stroke="#2f8fbd"
                strokeWidth="3"
              />

              <path
                d="M461 95 V104 L468 110"
                fill="none"
                stroke="#2f8fbd"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                d="M443 139 H479"
                stroke="#9bb9c9"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>

            {/* Left server */}
            <g className={styles.serverNode}>
              <rect
                x="105"
                y="350"
                width="130"
                height="112"
                rx="15"
                fill="#ffffff"
                stroke="#c5dbe6"
                strokeWidth="2"
              />

              <rect
                x="125"
                y="370"
                width="90"
                height="20"
                rx="5"
                fill="#eaf3f8"
                stroke="#b9d1df"
              />

              <rect
                x="125"
                y="398"
                width="90"
                height="20"
                rx="5"
                fill="#eaf3f8"
                stroke="#b9d1df"
              />

              <rect
                x="125"
                y="426"
                width="90"
                height="20"
                rx="5"
                fill="#eaf3f8"
                stroke="#b9d1df"
              />

              <circle cx="139" cy="380" r="3" fill="#2f8fbd" />
              <circle cx="139" cy="408" r="3" fill="#2f8fbd" />
              <circle cx="139" cy="436" r="3" fill="#2f8fbd" />
            </g>

            {/* Right server */}
            <g className={styles.serverNode}>
              <rect
                x="385"
                y="350"
                width="130"
                height="112"
                rx="15"
                fill="#ffffff"
                stroke="#c5dbe6"
                strokeWidth="2"
              />

              <rect
                x="405"
                y="370"
                width="90"
                height="20"
                rx="5"
                fill="#eaf3f8"
                stroke="#b9d1df"
              />

              <rect
                x="405"
                y="398"
                width="90"
                height="20"
                rx="5"
                fill="#eaf3f8"
                stroke="#b9d1df"
              />

              <rect
                x="405"
                y="426"
                width="90"
                height="20"
                rx="5"
                fill="#eaf3f8"
                stroke="#b9d1df"
              />

              <circle cx="419" cy="380" r="3" fill="#2f8fbd" />
              <circle cx="419" cy="408" r="3" fill="#2f8fbd" />
              <circle cx="419" cy="436" r="3" fill="#2f8fbd" />
            </g>

            {/* Bottom security / success node */}
            <g className={styles.bottomNode}>
              <rect
                x="250"
                y="430"
                width="120"
                height="72"
                rx="14"
                fill="#ffffff"
                stroke="#c5dbe6"
                strokeWidth="2"
              />

              <circle
                cx="310"
                cy="466"
                r="20"
                fill="#eaf3f8"
                stroke="#2f8fbd"
                strokeWidth="2"
              />

              <path
                d="M300 466 L307 473 L321 458"
                fill="none"
                stroke="#2f8fbd"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Decorative dots */}
            <g className={styles.smallDots}>
              <circle cx="62" cy="210" r="5" />
              <circle cx="555" cy="190" r="5" />
              <circle cx="70" cy="300" r="3" />
              <circle cx="560" cy="300" r="3" />
              <circle cx="210" cy="520" r="4" />
              <circle cx="425" cy="520" r="4" />
            </g>
          </svg>

          <div className={styles.visualLabel}>
            <span className={styles.statusDot} />
            Connected. Secure. Scalable.
          </div>
        </div>
      </div>
    </section>
  );
}