import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BellIcon,
  CheckCircleIcon,
  FileTextLineIcon,
  ShieldCheckLineIcon,
  SmartphoneIcon,
  WalletLineIcon,
} from "@/components/icons";
import {
  ANDROID_APK_DOWNLOAD_URL,
  ANDROID_APK_MIN_ANDROID,
  ANDROID_APK_SIZE,
  ANDROID_APK_VERSION,
  isApkDownloadConfigured,
} from "@/lib/app-download";

export const metadata: Metadata = {
  title: "Download mobile app",
  description:
    "Download the EasySchool Android app for parents and school users. Get attendance, diary, fee and notice updates on your phone.",
};

const highlights = [
  {
    icon: BellIcon,
    title: "Attendance and notices",
    text: "See attendance updates and school announcements without waiting for a message thread.",
  },
  {
    icon: FileTextLineIcon,
    title: "Homework and diary",
    text: "Daily diary entries and homework stay easy to find for parents.",
  },
  {
    icon: WalletLineIcon,
    title: "Fee visibility",
    text: "Keep fee reminders and payment-related updates close when your school uses them.",
  },
];

const installSteps = [
  "Download the APK file on your Android phone.",
  "Open the downloaded file and allow installation from this source if Android asks.",
  "Install EasySchool and sign in with the account provided by your school.",
];

const safetyNotes = [
  "Use only the official EasySchool APK shared by your school.",
  "This Android package is for EasySchool users, not a public app-store listing yet.",
  "If the install is blocked, check Android’s “Install unknown apps” setting for your browser or Files app.",
];

export default function MobileAppPage() {
  const configured = isApkDownloadConfigured();

  return (
    <main id="main" className="home mobile-app-page">
      <section className="mobile-app-hero" aria-labelledby="mobile-app-title">
        <div className="wrap mobile-app-hero-grid">
          <div className="mobile-app-copy">
            <span className="eyebrow">Mobile app</span>
            <h1 id="mobile-app-title">
              EasySchool,
              <br />
              <em>in your pocket.</em>
            </h1>
            <p className="mobile-app-lede">
              Download the EasySchool Android app to keep attendance, diary,
              notices and fee updates close. Built for schools and families
              using EasySchool.
            </p>

            <div className="mobile-app-actions">
              {configured ? (
                <a
                  className="button button-3d mobile-app-download"
                  href={ANDROID_APK_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Android APK
                  <ArrowUpRightIcon size={17} strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : (
                <Link className="button button-3d mobile-app-download" href="/contact">
                  Request download link
                  <ArrowUpRightIcon size={17} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              )}
              <a className="text-link" href="#install-steps">
                How to install <ArrowDownIcon size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <div className="mobile-app-meta" aria-label="App details">
              <span>
                <strong>{ANDROID_APK_VERSION}</strong>
                <small>Version</small>
              </span>
              <span>
                <strong>{ANDROID_APK_SIZE}</strong>
                <small>APK size</small>
              </span>
              <span>
                <strong>{ANDROID_APK_MIN_ANDROID}</strong>
                <small>Compatible</small>
              </span>
            </div>

            {!configured ? (
              <p className="mobile-app-config-note" role="status">
                Download link will be added here once the APK hosting URL is ready.
              </p>
            ) : null}
          </div>

          <div className="mobile-app-visual" aria-hidden="true">
            <div className="mobile-app-device">
              <div className="mobile-app-device-notch" />
              <div className="mobile-app-device-screen">
                <div className="mobile-app-screen-top">
                  <span className="mobile-app-screen-brand">
                    <SmartphoneIcon size={16} strokeWidth={1.7} />
                    EasySchool
                  </span>
                  <span className="mobile-app-screen-pill">Parent app</span>
                </div>

                <div className="mobile-app-screen-card">
                  <p className="mobile-app-screen-label">Today</p>
                  <h2>Ayesha is present</h2>
                  <p>Attendance was marked at 8:21 AM.</p>
                </div>

                <div className="mobile-app-screen-list">
                  <div className="mobile-app-screen-item">
                    <span className="mobile-app-screen-icon tone-green">
                      <FileTextLineIcon size={15} strokeWidth={1.75} />
                    </span>
                    <div>
                      <b>Diary updated</b>
                      <small>English homework added</small>
                    </div>
                  </div>
                  <div className="mobile-app-screen-item">
                    <span className="mobile-app-screen-icon tone-amber">
                      <WalletLineIcon size={15} strokeWidth={1.75} />
                    </span>
                    <div>
                      <b>Fee reminder</b>
                      <small>September challan available</small>
                    </div>
                  </div>
                  <div className="mobile-app-screen-item">
                    <span className="mobile-app-screen-icon tone-sky">
                      <BellIcon size={15} strokeWidth={1.75} />
                    </span>
                    <div>
                      <b>School notice</b>
                      <small>PTM schedule shared</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section mobile-app-highlights" aria-labelledby="app-highlights-title">
        <div className="wrap">
          <div className="section-head split">
            <div>
              <span className="eyebrow">What you get</span>
              <h2 id="app-highlights-title">The school day, without the chasing.</h2>
            </div>
            <p>
              The app keeps the most useful school updates in one place for the
              people who need them.
            </p>
          </div>

          <div className="mobile-app-cards">
            {highlights.map((item) => (
              <article key={item.title} className="mobile-app-card">
                <span className="icon-tile tone-forest">
                  <item.icon size={22} aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section mobile-app-install" id="install-steps" aria-labelledby="install-title">
        <div className="wrap mobile-app-install-grid">
          <div className="mobile-app-install-card">
            <span className="eyebrow">Install on Android</span>
            <h2 id="install-title">Download and install in minutes.</h2>
            <ol className="mobile-app-steps">
              {installSteps.map((step, index) => (
                <li key={step}>
                  <span className="mobile-app-step-num">0{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mobile-app-safety">
            <div className="mobile-app-safety-head">
              <span className="icon-tile tone-clay">
                <ShieldCheckLineIcon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3>Before you install</h3>
                <p> A quick check for a smooth install.</p>
              </div>
            </div>
            <ul className="mobile-app-safety-list">
              {safetyNotes.map((note) => (
                <li key={note}>
                  <CheckCircleIcon size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="mobile-app-safety-actions">
              {configured ? (
                <a
                  className="button button-3d"
                  href={ANDROID_APK_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download APK
                  <ArrowUpRightIcon size={17} strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : (
                <Link className="button button-3d" href="/contact">
                  Talk to our team
                  <ArrowUpRightIcon size={17} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              )}
              <p className="mobile-app-file-note">
                Android package · {ANDROID_APK_VERSION} · {ANDROID_APK_SIZE}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
