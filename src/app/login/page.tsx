import { Albert_Sans } from "next/font/google";
import { redirect } from "next/navigation";
import { signIn, auth } from "@/auth";
import styles from "./login.module.css";

const albertSans = Albert_Sans({ subsets: ["latin"] });

// Illustrative results. The ranges match the seeded test types.
const EXAMPLE_RESULTS = [
  { name: "Hemoglobin", value: 14.8, unit: "g/dL", low: 13, high: 17 },
  { name: "Fasting glucose", value: 104, unit: "mg/dL", low: 70, high: 99 },
  { name: "Potassium", value: 4.7, unit: "mmol/L", low: 3.5, high: 5 },
  { name: "TSH", value: 1.8, unit: "mIU/L", low: 0.4, high: 4 },
  { name: "Vitamin D", value: 24, unit: "ng/mL", low: 30, high: 100 },
  { name: "Ferritin", value: 88, unit: "ng/mL", low: 20, high: 250 },
];

type ExampleResult = (typeof EXAMPLE_RESULTS)[number];

function getStatus({ value, low, high }: ExampleResult) {
  if (value < low) return "Low";
  if (value > high) return "High";
  return "In range";
}

// Every test's range is drawn over the same middle half of the track (25% to
// 75%, as in .track), so results in different units line up.
function getPosition({ value, low, high }: ExampleResult) {
  return `${25 + (50 * (value - low)) / (high - low)}%`;
}

export default async function LoginPage() {
  const session = await auth();
  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className={`${styles.page} ${albertSans.className}`}>
      <div className={styles.brand}>
        <DropMark />
        HealthSnap
      </div>

      <section className={styles.intro}>
        <h1 className={styles.headline}>See what’s in range, and what isn’t</h1>
        <div className={styles.signIn}>
          <p className={styles.lede}>
            Add your blood test results and follow each one over time.
          </p>
          <form
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/dashboard" });
            }}
          >
            <button type="submit" className={styles.google}>
              <span className={styles.googleMark}>
                <GoogleMark />
              </span>
              Continue with Google
            </button>
          </form>
          <p className={styles.note}>
            New here? This creates your account too.
          </p>
        </div>
      </section>

      <figure>
        <figcaption className={`${styles.row} ${styles.key}`}>
          <span>Example results</span>
          <span className={styles.rangeKey}>Typical range</span>
        </figcaption>
        <ul>
          {EXAMPLE_RESULTS.map((result) => {
            const status = getStatus(result);
            return (
              <li
                key={result.name}
                className={styles.row}
                data-out-of-range={status !== "In range" || undefined}
              >
                <span className={styles.name}>{result.name}</span>
                <span className={styles.track} aria-hidden="true">
                  <span className={styles.low}>{result.low}</span>
                  <span className={styles.high}>{result.high}</span>
                  <span
                    className={styles.dot}
                    style={{ left: getPosition(result) }}
                  />
                </span>
                <span className={styles.result}>
                  <span className={styles.value}>{result.value}</span>{" "}
                  {result.unit}
                </span>
                <span className={styles.status}>{status}</span>
              </li>
            );
          })}
        </ul>
      </figure>
    </main>
  );
}

function DropMark() {
  return (
    <svg viewBox="8 0 48 64" aria-hidden="true" className={styles.drop}>
      <path
        d="M32 2C32 2 10 25 10 40a22 22 0 0 0 44 0C54 25 32 2 32 2Z"
        fill="currentColor"
      />
      <path
        d="M17 42h8l5-12 6 21 5-9h6"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
