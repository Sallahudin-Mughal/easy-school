import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ClipboardListIcon,
  RocketIcon,
  UserPlusIcon,
} from "@/components/icons";
import { HomeHero } from "@/components/home-hero";
import { Features } from "@/components/features";
import { ModuleCatalogue } from "@/components/module-catalogue";
import { RolesGrid } from "@/components/roles-grid";
import { Pricing } from "@/components/pricing";
import { modules, roles } from "@/lib/catalogue";

const faqs = [
  {
    question: "Do I need to install anything?",
    answer:
      "The ERP is accessed through a web browser. The companion parent mobile app has its own installation and rollout process.",
  },
  {
    question: "How is access to school data managed?",
    answer:
      "The ERP uses staff roles and permissions. Parent accounts are linked to their own children, with access checks on the school backend.",
  },
  {
    question: "Can parents pay school fees online?",
    answer:
      "The ERP includes a configurable online payment workflow. A supported production gateway must be connected before accepting real payments. JazzCash and EasyPaisa availability is not yet confirmed.",
  },
  {
    question: "How do WhatsApp reminders work?",
    answer:
      "Manual WhatsApp reminder links are supported. Automated messages depend on a configured provider and its applicable usage costs.",
  },
  {
    question: "Can I change or cancel my plan?",
    answer:
      "Commercial terms are still being finalised. The plans shown here are layout examples, not active subscriptions, and no payment is collected on this website.",
  },
  {
    question: "Is Urdu available?",
    answer:
      "Urdu localisation is included in the planned feature catalogue. Full interface availability needs confirmation before release.",
  },
];

export default function Home() {
  return (
    <main id="main" className="home">
      <HomeHero />

      <section className="metrics-band reveal" aria-label="EasySchool at a glance">
        <div className="wrap metrics-grid ">
          <div>
            <strong>24</strong>
            <span>modules in one workspace</span>
          </div>
          <div>
            <strong>6</strong>
            <span>role-based dashboards</span>
          </div>
          <div>
            <strong>2</strong>
            <span>apps, one school record</span>
          </div>
          <div>
            <strong>1</strong>
            <span>login for the whole school</span>
          </div>
        </div>
      </section>

      <section className="home-section modules-section" id="modules">
        <div className="wrap">
          <div className="section-head split reveal">
            <div>
              <span className="eyebrow">The full toolkit</span>
              <h2>One place for every school workflow.</h2>
            </div>
            <p>
              From the front gate to the fee counter, the same record follows
              the student - without a second spreadsheet.
            </p>
          </div>
          <ModuleCatalogue items={modules} />
        </div>
      </section>

      <Features />

      <section className="home-section roles-section" id="roles">
        <div className="wrap">
          <div className="section-head split reveal">
            <div>
              <span className="eyebrow">For your whole team</span>
              <h2>Every role gets its own front door.</h2>
            </div>
            <p>
              Six focused workspaces, with access shaped around each
              responsibility. No one sees more than their work needs.
            </p>
          </div>
          <RolesGrid items={roles} />
        </div>
      </section>

      <section className="home-section steps-section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Getting started</span>
            <h2>Three steps to a connected school.</h2>
            <p>
              Bring your people and everyday workflows into one place, a term at
              a time.
            </p>
          </div>
          <ol className="steps-list">
            <li className="reveal" style={{ ["--reveal-delay" as string]: "60ms" }}>
              <span className="step-num">01</span>
              <span className="step-icon">
                <ClipboardListIcon size={20} aria-hidden="true" />
              </span>
              <h3>Set up your school</h3>
              <p>
                Add school details, academic sessions, classes and your team.
              </p>
            </li>
            <li className="reveal" style={{ ["--reveal-delay" as string]: "140ms" }}>
              <span className="step-num">02</span>
              <span className="step-icon">
                <UserPlusIcon size={20} aria-hidden="true" />
              </span>
              <h3>Bring in your students</h3>
              <p>
                Organise student profiles, guardians and class assignments.
              </p>
            </li>
            <li className="reveal" style={{ ["--reveal-delay" as string]: "220ms" }}>
              <span className="step-num">03</span>
              <span className="step-icon">
                <RocketIcon size={20} aria-hidden="true" />
              </span>
              <h3>Start the school day</h3>
              <p>
                Record attendance, manage fees and keep families informed.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="home-section pricing-section" id="pricing">
        <div className="wrap">
          <div className="section-head split reveal">
            <div>
              <span className="eyebrow">Plans for your school</span>
              <h2>A clear plan for every stage.</h2>
            </div>
            <p>
              From a first classroom to a growing school network. Prices are
              draft reference points while commercial terms are finalised.
            </p>
          </div>
          <Pricing />
        </div>
      </section>

      <section className="home-section faq-section" id="faq">
        <div className="wrap faq-layout">
          <div className="faq-intro reveal">
            <span className="eyebrow">FAQ</span>
            <h2>A few things you might ask.</h2>
            <p>
              Still deciding what your school needs? Tell us about your team and
              we will walk through the modules with you.
            </p>
            <Link className="text-link" href="/contact">
              Talk to our team <ArrowRightIcon size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
          <div className="faq-list reveal" style={{ ["--reveal-delay" as string]: "120ms" }}>
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <div className="cta-panel reveal reveal-scale">
            <div className="cta-copy">
              <span className="eyebrow light">Your next term starts here</span>
              <h2>Bring your school together.</h2>
              <p>Less administrative work. More room for learning.</p>
            </div>
            <div className="cta-actions">
              <Link className="button light" href="/register-school?plan=trial">
                Start a free trial <ArrowUpRightIcon size={17} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link className="text-link light" href="/contact">
                Talk to sales <ArrowRightIcon size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <small>
                Local preview - registration is a review workflow. No payment is
                collected.
              </small>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
