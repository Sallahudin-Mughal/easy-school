import {
  ArrowUpRightIcon,
  BellLineIcon,
  CalendarLineIcon,
  ChatLineIcon,
  CheckCircleIcon,
  OverviewIcon,
  QrCodeLineIcon,
  SettingsLineIcon,
  UsersLineIcon,
  WalletLineIcon,
} from "@/components/icons";
import Image from "next/image";

// Illustrative product UI. Every name, number and amount is sample data.
export function HeroDashboard() {
  return (
    <figure
      className="app-frame"
      aria-label="EasySchool dashboard preview showing sample attendance, student and fee data"
    >
      <div className="app-chrome">
        <span className="app-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="app-url">www.easyschool.com/dashboard</span>
      </div>
      <div className="app-shell">
        <aside className="app-rail" aria-hidden="true">
          <span className="rail-logo">
            <Image
              src="/brand/easy-school-mark.png"
              alt=""
              width={582}
              height={445}
              sizes="20px"
            />
          </span>
          <span className="rail-item is-active">
            <OverviewIcon size={15} />
            <b>Overview</b>
          </span>
          <span className="rail-item">
            <QrCodeLineIcon size={15} />
            <b>Attendance</b>
          </span>
          <span className="rail-item">
            <WalletLineIcon size={15} />
            <b>Fees</b>
          </span>
          <span className="rail-item">
            <UsersLineIcon size={15} />
            <b>People</b>
          </span>
          <span className="rail-item">
            <CalendarLineIcon size={15} />
            <b>Timetable</b>
          </span>
          <span className="rail-spacer" />
          <span className="rail-item">
            <SettingsLineIcon size={15} />
            <b>Settings</b>
          </span>
        </aside>
        <div className="app-content">
          <div className="app-head">
            <div>
              <small>Monday, 14 September</small>
              <strong>Good morning, Ayesha.</strong>
            </div>
            <span className="app-bell" aria-hidden="true">
              <BellLineIcon size={14} />
              <i />
            </span>
            <span className="app-avatar" aria-hidden="true">
              AK
            </span>
          </div>
          <div className="app-kpis">
            <div>
              <small>Students</small>
              <strong>1,284</strong>
              <span className="trend">+12 this term</span>
            </div>
            <div>
              <small>Present today</small>
              <strong>93.5%</strong>
              <span className="trend">1,200 checked in</span>
            </div>
            <div>
              <small>Fees pending</small>
              <strong>PKR 2.4L</strong>
              <span className="trend trend-muted">84 invoices</span>
            </div>
          </div>
          <div className="app-grid">
            <section className="app-card roster-card" aria-label="Sample class register">
              <div className="app-card-head">
                <div>
                  <strong>Attendance · Grade 7B</strong>
                  <small>Monday register</small>
                </div>
                <span className="scan-btn">
                  <QrCodeLineIcon size={11} strokeWidth={2} /> Scan QR
                </span>
              </div>
              <ul className="roster" aria-hidden="true">
                <li>
                  <span className="roster-avatar">AK</span>
                  <div>
                    <b>Ayesha Khan</b>
                    <small>7B · Roll 04</small>
                  </div>
                  <span className="status status-present">Present</span>
                  <time>8:01</time>
                </li>
                <li>
                  <span className="roster-avatar">HA</span>
                  <div>
                    <b>Hamza Ali</b>
                    <small>7B · Roll 11</small>
                  </div>
                  <span className="status status-present">Present</span>
                  <time>8:03</time>
                </li>
                <li>
                  <span className="roster-avatar">ZA</span>
                  <div>
                    <b>Zara Ahmed</b>
                    <small>7B · Roll 19</small>
                  </div>
                  <span className="status status-late">Late</span>
                  <time>8:21</time>
                </li>
                <li>
                  <span className="roster-avatar">BN</span>
                  <div>
                    <b>Bilal Noor</b>
                    <small>7B · Roll 23</small>
                  </div>
                  <span className="status status-absent">Absent</span>
                  <time>—</time>
                </li>
              </ul>
              <div className="roster-foot" aria-hidden="true">
                <span>24 of 26 marked</span>
                <span className="foot-link">
                  Open register <ArrowUpRightIcon size={11} strokeWidth={2} />
                </span>
              </div>
            </section>
            <aside className="app-card fee-card" aria-hidden="true">
              <div className="app-card-head">
                <div>
                  <strong>Fee collection</strong>
                  <small>September 2026</small>
                </div>
                <span className="fee-pct">78%</span>
              </div>
              <div className="fee-bar">
                <i />
              </div>
              <strong className="fee-total">
                PKR 8.7L <small>collected</small>
              </strong>
              <ul className="fee-list">
                <li>
                  <span>Tuition</span>
                  <b>PKR 6.2L</b>
                </li>
                <li>
                  <span>Transport</span>
                  <b>PKR 1.4L</b>
                </li>
                <li>
                  <span>Activities</span>
                  <b>PKR 1.1L</b>
                </li>
              </ul>
              <div className="fee-reminder">
                <ChatLineIcon size={12} />
                <span>12 reminders queued</span>
                <CheckCircleIcon size={12} />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </figure>
  );
}
