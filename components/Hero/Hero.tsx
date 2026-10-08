"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useNavigation } from "@/context/NavigationContext";
import Button from "../ui/Button/Button";
import styles from "./Hero.module.css";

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
        {/* LEFT CONTENT */}
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Enterprise IT Solutions
          </div>

          <h1 className={styles.title}>
            IT that moves
            <br />
            <span>business forward.</span>
          </h1>

          <p className={styles.description}>
            We design, implement, and support smarter IT environments that
            keep your organization secure, connected, and ready for what&apos;s
            next.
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
            <p>
              Technology built around the way your business works.
            </p>
          </div>
        </div>

        {/* RIGHT 3D VISUAL */}
        <div className={styles.visual}>
          <div className={styles.visualGlow} />
          <div className={styles.visualGrid} />

          <div className={styles.techIllustrationWrap}>
            {/* 3D SVG */}
            <svg
              className={styles.techIllustration}
              viewBox="0 0 620 520"
              role="img"
              aria-labelledby="heroTechTitle heroTechDescription"
            >
              <title id="heroTechTitle">
                Enterprise cloud infrastructure
              </title>

              <desc id="heroTechDescription">
                A three-dimensional visualization of cloud infrastructure,
                servers, connected systems and enterprise technology.
              </desc>

              <defs>
                {/* CLOUD GRADIENTS */}
                <linearGradient
                  id="cloudFront"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#9be7f7" />
                  <stop offset="45%" stopColor="#4bb3d8" />
                  <stop offset="100%" stopColor="#247ca8" />
                </linearGradient>

                <linearGradient
                  id="cloudTop"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#d8f7ff" />
                  <stop offset="45%" stopColor="#8bdcf2" />
                  <stop offset="100%" stopColor="#48afd4" />
                </linearGradient>

                <linearGradient
                  id="cloudSide"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#2f8fbd" />
                  <stop offset="100%" stopColor="#123b5d" />
                </linearGradient>

                {/* SERVER GRADIENTS */}
                <linearGradient
                  id="serverFront"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#2f8fbd" />
                  <stop offset="55%" stopColor="#123b5d" />
                  <stop offset="100%" stopColor="#071f33" />
                </linearGradient>

                <linearGradient
                  id="serverTop"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#76cce7" />
                  <stop offset="100%" stopColor="#205f83" />
                </linearGradient>

                <linearGradient
                  id="serverSide"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#164b6b" />
                  <stop offset="100%" stopColor="#061c30" />
                </linearGradient>

                {/* ACCENT */}
                <linearGradient
                  id="cyanAccent"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#72c4e5" />
                  <stop offset="50%" stopColor="#b2efff" />
                  <stop offset="100%" stopColor="#2f8fbd" />
                </linearGradient>

                {/* GLOWS */}
                <radialGradient
                  id="cloudGlow"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop
                    offset="0%"
                    stopColor="#72c4e5"
                    stopOpacity="0.38"
                  />
                  <stop
                    offset="55%"
                    stopColor="#2f8fbd"
                    stopOpacity="0.12"
                  />
                  <stop
                    offset="100%"
                    stopColor="#2f8fbd"
                    stopOpacity="0"
                  />
                </radialGradient>

                <radialGradient
                  id="floorGlow"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop
                    offset="0%"
                    stopColor="#72c4e5"
                    stopOpacity="0.24"
                  />
                  <stop
                    offset="100%"
                    stopColor="#72c4e5"
                    stopOpacity="0"
                  />
                </radialGradient>

                {/* SHADOW */}
                <filter
                  id="objectShadow"
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                >
                  <feDropShadow
                    dx="0"
                    dy="24"
                    stdDeviation="22"
                    floodColor="#123b5d"
                    floodOpacity="0.2"
                  />
                </filter>

                <filter
                  id="softGlow"
                  x="-100%"
                  y="-100%"
                  width="300%"
                  height="300%"
                >
                  <feGaussianBlur stdDeviation="12" />
                </filter>
              </defs>

              {/* AMBIENT GLOW */}
              <ellipse
                cx="320"
                cy="235"
                rx="205"
                ry="180"
                fill="url(#cloudGlow)"
              />

              <ellipse
                cx="320"
                cy="446"
                rx="220"
                ry="38"
                fill="url(#floorGlow)"
                filter="url(#softGlow)"
              />

              {/* BACK NETWORK */}
              <g
                fill="none"
                stroke="#72c4e5"
                strokeWidth="1"
                opacity="0.22"
              >
                <path d="M90 170 L172 170 L216 128" />
                <path d="M530 166 L448 166 L406 126" />
                <path d="M92 336 L160 336 L198 302" />
                <path d="M528 338 L462 338 L422 302" />

                <path d="M172 170 V102 H230" />
                <path d="M448 166 V96 H394" />

                <path d="M160 336 V398 H226" />
                <path d="M462 338 V402 H394" />
              </g>

              {/* NETWORK NODES */}
              <g fill="#72c4e5">
                <circle cx="90" cy="170" r="3" />
                <circle cx="530" cy="166" r="3" />
                <circle cx="92" cy="336" r="3" />
                <circle cx="528" cy="338" r="3" />

                <circle cx="172" cy="102" r="2.5" />
                <circle cx="448" cy="96" r="2.5" />

                <circle cx="160" cy="398" r="2.5" />
                <circle cx="462" cy="402" r="2.5" />
              </g>

              {/* CLOUD SHADOW */}
              <ellipse
                cx="320"
                cy="270"
                rx="152"
                ry="26"
                fill="#123b5d"
                opacity="0.12"
                filter="url(#softGlow)"
              />

              {/* CLOUD 3D */}
              <g filter="url(#objectShadow)">
                <path
                  d="M187 254 C169 236 170 205 192 187 C208 174 229 171 247 177 C258 145 289 124 325 127 C360 129 389 150 398 180 C414 168 437 166 457 177 C480 190 491 214 486 237 C507 240 523 255 527 276 L527 296 L191 296 C178 286 176 270 187 254 Z"
                  fill="url(#cloudSide)"
                />

                <path
                  d="M177 242 C159 225 161 195 184 178 C200 166 221 163 240 169 C251 137 282 116 318 119 C353 121 382 142 391 172 C407 160 430 158 450 169 C473 182 484 206 479 229 C500 232 516 247 520 268 C524 291 507 310 484 315 L205 315 C180 311 164 295 164 273 C164 260 168 250 177 242 Z"
                  fill="url(#cloudTop)"
                />

                <path
                  d="M164 273 C164 295 181 312 205 315 L484 315 C507 310 524 291 520 268 L520 286 C524 307 507 327 484 332 L205 332 C181 328 164 311 164 290 Z"
                  fill="url(#cloudFront)"
                  opacity="0.88"
                />

                <path
                  d="M205 315 L484 315 L484 332 L205 332 Z"
                  fill="#123b5d"
                  opacity="0.18"
                />
              </g>

              {/* CLOUD HIGHLIGHTS */}
              <path
                d="M195 225 C208 201 228 191 251 195"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeOpacity="0.42"
                strokeLinecap="round"
              />

              <path
                d="M276 145 C302 132 332 135 353 151"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeOpacity="0.4"
                strokeLinecap="round"
              />

              <path
                d="M400 192 C421 182 445 188 458 204"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeOpacity="0.3"
                strokeLinecap="round"
              />

              {/* CLOUD CONNECTIONS */}
              <g
                fill="none"
                stroke="url(#cyanAccent)"
                strokeWidth="1.3"
                opacity="0.72"
              >
                <path d="M226 315 V356" />
                <path d="M276 315 V375" />
                <path d="M324 315 V350" />
                <path d="M372 315 V374" />
                <path d="M420 315 V354" />
              </g>

              <g fill="#b2efff">
                <circle cx="226" cy="356" r="3" />
                <circle cx="276" cy="375" r="3" />
                <circle cx="324" cy="350" r="3" />
                <circle cx="372" cy="374" r="3" />
                <circle cx="420" cy="354" r="3" />
              </g>

              {/* SERVER 1 */}
              <g>
                <path
                  d="M130 366 L170 350 L194 362 L153 380 Z"
                  fill="url(#serverTop)"
                />

                <path
                  d="M153 380 L194 362 V423 L153 441 Z"
                  fill="url(#serverSide)"
                />

                <path
                  d="M130 366 L153 380 V441 L130 427 Z"
                  fill="url(#serverFront)"
                />

                <path
                  d="M137 377 L153 386 V393 L137 384 Z"
                  fill="#72c4e5"
                  opacity="0.72"
                />

                <path
                  d="M137 397 L153 406 V413 L137 404 Z"
                  fill="#72c4e5"
                  opacity="0.48"
                />

                <path
                  d="M137 417 L153 426 V433 L137 424 Z"
                  fill="#72c4e5"
                  opacity="0.32"
                />
              </g>

              {/* SERVER 2 */}
              <g>
                <path
                  d="M216 344 L266 323 L294 337 L244 359 Z"
                  fill="url(#serverTop)"
                />

                <path
                  d="M244 359 L294 337 V430 L244 454 Z"
                  fill="url(#serverSide)"
                />

                <path
                  d="M216 344 L244 359 V454 L216 438 Z"
                  fill="url(#serverFront)"
                />

                <path
                  d="M224 358 L244 369 V379 L224 368 Z"
                  fill="#9be7f7"
                  opacity="0.8"
                />

                <path
                  d="M224 386 L244 397 V407 L224 396 Z"
                  fill="#72c4e5"
                  opacity="0.62"
                />

                <path
                  d="M224 414 L244 425 V435 L224 424 Z"
                  fill="#72c4e5"
                  opacity="0.44"
                />
              </g>

              {/* CENTRAL SERVER */}
              <g filter="url(#objectShadow)">
                <path
                  d="M303 351 L353 327 L384 342 L333 367 Z"
                  fill="url(#serverTop)"
                />

                <path
                  d="M333 367 L384 342 V431 L333 458 Z"
                  fill="url(#serverSide)"
                />

                <path
                  d="M303 351 L333 367 V458 L303 441 Z"
                  fill="url(#serverFront)"
                />

                <path
                  d="M311 365 L333 377 V389 L311 377 Z"
                  fill="#b2efff"
                />

                <path
                  d="M311 396 L333 408 V420 L311 408 Z"
                  fill="#72c4e5"
                  opacity="0.72"
                />

                <path
                  d="M311 427 L333 439 V451 L311 439 Z"
                  fill="#72c4e5"
                  opacity="0.45"
                />

                <circle
                  cx="367"
                  cy="357"
                  r="2.5"
                  fill="#b2efff"
                />
              </g>

              {/* SERVER 4 */}
              <g>
                <path
                  d="M400 345 L443 326 L469 339 L425 361 Z"
                  fill="url(#serverTop)"
                />

                <path
                  d="M425 361 L469 339 V427 L425 449 Z"
                  fill="url(#serverSide)"
                />

                <path
                  d="M400 345 L425 361 V449 L400 434 Z"
                  fill="url(#serverFront)"
                />

                <path
                  d="M407 359 L425 370 V380 L407 369 Z"
                  fill="#72c4e5"
                  opacity="0.72"
                />

                <path
                  d="M407 386 L425 397 V407 L407 396 Z"
                  fill="#72c4e5"
                  opacity="0.52"
                />

                <path
                  d="M407 413 L425 424 V434 L407 423 Z"
                  fill="#72c4e5"
                  opacity="0.34"
                />
              </g>

              {/* SERVER 5 */}
              <g>
                <path
                  d="M476 365 L512 349 L534 360 L497 378 Z"
                  fill="url(#serverTop)"
                />

                <path
                  d="M497 378 L534 360 V418 L497 436 Z"
                  fill="url(#serverSide)"
                />

                <path
                  d="M476 365 L497 378 V436 L476 423 Z"
                  fill="url(#serverFront)"
                />

                <path
                  d="M482 378 L497 387 V395 L482 386 Z"
                  fill="#72c4e5"
                  opacity="0.68"
                />

                <path
                  d="M482 399 L497 408 V416 L482 407 Z"
                  fill="#72c4e5"
                  opacity="0.42"
                />
              </g>

              {/* SERVER CONNECTIONS */}
              <g
                fill="none"
                stroke="#72c4e5"
                strokeWidth="1"
                strokeOpacity="0.42"
              >
                <path d="M153 441 L153 465 L333 465" />
                <path d="M244 454 L244 475 L425 475" />
                <path d="M333 458 V482 H497" />
                <path d="M425 449 V475" />
                <path d="M497 436 V465" />
              </g>

              {/* FLOOR */}
              <path
                d="M92 466 H532"
                stroke="#72c4e5"
                strokeWidth="1"
                strokeOpacity="0.22"
              />

              <path
                d="M132 482 H490"
                stroke="#72c4e5"
                strokeWidth="1"
                strokeOpacity="0.12"
              />

              {/* FLOOR NODES */}
              <g fill="#8bdcf2">
                <circle cx="153" cy="465" r="2.5" />
                <circle cx="244" cy="475" r="2.5" />
                <circle cx="333" cy="482" r="3" />
                <circle cx="425" cy="475" r="2.5" />
                <circle cx="497" cy="465" r="2.5" />
              </g>

              {/* FLOATING PARTICLES */}
              <g fill="#72c4e5">
                <circle cx="111" cy="126" r="1.5" />
                <circle cx="143" cy="93" r="2" />
                <circle cx="493" cy="116" r="1.5" />
                <circle cx="518" cy="226" r="2" />
                <circle cx="103" cy="287" r="1.5" />
                <circle cx="540" cy="285" r="1.5" />
                <circle cx="207" cy="76" r="1.5" />
                <circle cx="416" cy="72" r="1.5" />
              </g>

              {/* SIGNAL LINES */}
              <g
                fill="none"
                stroke="#72c4e5"
                strokeWidth="1"
                opacity="0.28"
              >
                <path d="M114 126 H143" />
                <path d="M493 116 H522" />
                <path d="M103 287 H133" />
                <path d="M510 285 H540" />
              </g>
            </svg>

            {/* =========================
                TEXT ON IMAGE
            ========================== */}

            <div
              className={`${styles.imageText} ${styles.imageTextTop}`}
            >
              <span className={styles.imageTextLine} />

              <div>
                <strong>SMART IT</strong>
                <small>CONNECTED ECOSYSTEM</small>
              </div>
            </div>

            <div
              className={`${styles.imageText} ${styles.imageTextMiddle}`}
            >
              <div>
                <strong>SECURE</strong>
                <small>ENDPOINT PROTECTION</small>
              </div>

              <span className={styles.imageTextLine} />
            </div>

            <div
              className={`${styles.imageText} ${styles.imageTextBottom}`}
            >
              <span className={styles.imageTextDot} />

              <div>
                <strong>24 / 7</strong>
                <small>REAL-TIME VISIBILITY</small>
              </div>
            </div>

            <div className={styles.imageCenterText}>
              <span>ENTERPRISE</span>
              <strong>TECHNOLOGY</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}