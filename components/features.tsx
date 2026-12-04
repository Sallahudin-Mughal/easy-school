import {
  ArrowUpRightIcon,
  BanknoteLineIcon,
  BellIcon,
  CheckCircleIcon,
  FileTextLineIcon,
  QrCodeIcon,
  WalletIcon,
} from "@/components/icons";

const students = [
  { initials: "AK", name: "Ayesha Khan", status: "Present", tone: "ok" },
  { initials: "HA", name: "Hamza Ali", status: "Present", tone: "ok" },
  { initials: "ZA", name: "Zara Ahmed", status: "Late", tone: "late" },
  { initials: "BN", name: "Bilal Noor", status: "Absent", tone: "absent" },
];

export function Features() {
  return (
    <section className="home-section features-section" id="product">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Why EasySchool</span>
          <h2>
            Less chasing paper.
            <br />
            More school day.
          </h2>
          <p>
            Attendance, fees, classrooms and families share one record, so your
            team stops re-typing what the school already knows.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-copy">
              <span className="icon-tile tone-forest">
                <QrCodeIcon size={22} aria-hidden="true" />
              </span>
              <h3>Attendance in seconds.</h3>
              <p>
                Scan a student ID at the gate, or mark the register by hand. The
                office sees the same record as the teacher.
              </p>
              <small className="card-note">
                QR scanning integration to confirm.
              </small>
            </div>
            <div className="mini-ui" aria-hidden="true">
              <div className="mini-panel">
                <div className="mini-head">
                  <span>Grade 7B · Monday</span>
                  <span className="mini-chip">Scan</span>
                </div>
                <ul className="mini-rows">
                  {students.map((student) => (
                    <li key={student.name}>
                      <span className="mini-avatar">{student.initials}</span>
                      <b>{student.name}</b>
                      <span className={`mini-status ${student.tone}`}>
                        {student.status}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mini-foot">
                  <span>24 of 26 marked</span>
                  <span>8:21 AM</span>
                </div>
              </div>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-copy">
              <span className="icon-tile tone-clay">
                <WalletIcon size={22} aria-hidden="true" />
              </span>
              <h3>Fees that reconcile.</h3>
              <p>
                Generate monthly invoices and challans in PKR, record payments,
                and keep balances and receipts together.
              </p>
              <small className="card-note">
                Online gateways depend on configuration.
              </small>
            </div>
            <div className="mini-ui" aria-hidden="true">
              <div className="mini-panel mini-invoice">
                <div className="mini-head">
                  <span>INV-2026-014</span>
                  <span className="mini-chip paid">Paid</span>
                </div>
                <strong className="invoice-total">PKR 24,500</strong>
                <span className="invoice-caption">Tuition · September</span>
                <ul className="invoice-lines">
                  <li>
                    <span>Tuition fee</span>
                    <b>PKR 20,000</b>
                  </li>
                  <li>
                    <span>Transport</span>
                    <b>PKR 3,500</b>
                  </li>
                  <li>
                    <span>Activities</span>
                    <b>PKR 1,000</b>
                  </li>
                </ul>
                <div className="mini-foot">
                  <span>Balance</span>
                  <b>PKR 0</b>
                </div>
              </div>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-copy">
              <span className="icon-tile tone-sky">
                <BellIcon size={22} aria-hidden="true" />
              </span>
              <h3>Families kept in the loop.</h3>
              <p>
                Linked children, diary entries, attendance and notices live in
                one parent app — no group chat required.
              </p>
              <small className="card-note">
                Availability depends on your app rollout.
              </small>
            </div>
            <div className="mini-ui" aria-hidden="true">
              <div className="mini-panel mini-notifs">
                <div className="mini-head">
                  <span>Parent app</span>
                  <span className="mini-chip">Today</span>
                </div>
                <div className="mini-notif">
                  <span className="mini-notif-icon">
                    <FileTextLineIcon size={13} strokeWidth={1.75} />
                  </span>
                  <div>
                    <b>Diary added</b>
                    <small>English · Homework</small>
                  </div>
                  <time>2m</time>
                </div>
                <div className="mini-notif">
                  <span className="mini-notif-icon">
                    <CheckCircleIcon size={13} strokeWidth={1.75} />
                  </span>
                  <div>
                    <b>Attendance marked</b>
                    <small>Ayesha · Present</small>
                  </div>
                  <time>1h</time>
                </div>
                <div className="mini-notif">
                  <span className="mini-notif-icon">
                    <BanknoteLineIcon size={13} strokeWidth={1.75} />
                  </span>
                  <div>
                    <b>Fee reminder</b>
                    <small>September invoice</small>
                  </div>
                  <time>3h</time>
                </div>
                <div className="mini-foot">
                  <span>One account, every child</span>
                  <ArrowUpRightIcon size={12} strokeWidth={2} />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
