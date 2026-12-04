"use client";

import { useMemo, useState } from "react";
import {
  BellIcon,
  BillCheckIcon,
  BillListIcon,
  CalendarMarkIcon,
  CardIcon,
  CaseRoundIcon,
  ChartSquareIcon,
  ChatRoundDotsIcon,
  ClipboardCheckIcon,
  DiplomaIcon,
  DocumentTextIcon,
  MegaphoneIcon,
  PhoneCallingRoundedIcon,
  PlaneIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  TagPriceIcon,
  TranslationIcon,
  UserHeartRoundedIcon,
  UserIdIcon,
  UsersGroupRoundedIcon,
  WalletMoneyIcon,
  Widget3Icon,
} from "@/components/icons";
import type { Feature } from "@/lib/catalogue";

const moduleIcons: Record<string, typeof UsersGroupRoundedIcon> = {
  "Student Management": UsersGroupRoundedIcon,
  "Staff & Teachers": CaseRoundIcon,
  "Guardian / Parent Records": UserHeartRoundedIcon,
  "QR Attendance Scanner": QrCodeIcon,
  "Manual Attendance": ClipboardCheckIcon,
  "Fee Structures": TagPriceIcon,
  "Auto Invoice Generation": BillListIcon,
  "Online Fee Payment": CardIcon,
  "Payment Verification": BillCheckIcon,
  "Salary Payments": WalletMoneyIcon,
  "Exams & Marks": DocumentTextIcon,
  "Report Cards (PDF)": DiplomaIcon,
  "Timetable Builder": CalendarMarkIcon,
  "Announcements": MegaphoneIcon,
  "Notifications Center": BellIcon,
  "WhatsApp Reminders": ChatRoundDotsIcon,
  "Contacts Directory": PhoneCallingRoundedIcon,
  "ID Card Builder": UserIdIcon,
  "Leave Requests": PlaneIcon,
  "Role-based Dashboards": Widget3Icon,
  "Mobile PWA": SmartphoneIcon,
  "Reports & Analytics": ChartSquareIcon,
  "Secure & Multi-tenant": ShieldCheckIcon,
  "Bilingual Ready": TranslationIcon,
};

const categories = [
  "All",
  "Student & staff",
  "Attendance & classes",
  "Fees & payroll",
  "Exams & reports",
  "Communication",
  "Platform",
] as const;

type Category = (typeof categories)[number];

const categoryByTitle: Record<string, Exclude<Category, "All">> = {
  "Student Management": "Student & staff",
  "Staff & Teachers": "Student & staff",
  "Guardian / Parent Records": "Student & staff",
  "ID Card Builder": "Student & staff",
  "QR Attendance Scanner": "Attendance & classes",
  "Manual Attendance": "Attendance & classes",
  "Timetable Builder": "Attendance & classes",
  "Leave Requests": "Attendance & classes",
  "Fee Structures": "Fees & payroll",
  "Auto Invoice Generation": "Fees & payroll",
  "Online Fee Payment": "Fees & payroll",
  "Payment Verification": "Fees & payroll",
  "Salary Payments": "Fees & payroll",
  "Exams & Marks": "Exams & reports",
  "Report Cards (PDF)": "Exams & reports",
  "Reports & Analytics": "Exams & reports",
  "Role-based Dashboards": "Exams & reports",
  "Announcements": "Communication",
  "Notifications Center": "Communication",
  "WhatsApp Reminders": "Communication",
  "Contacts Directory": "Communication",
  "Mobile PWA": "Platform",
  "Secure & Multi-tenant": "Platform",
  "Bilingual Ready": "Platform",
};

const toneByCategory: Record<Exclude<Category, "All">, string> = {
  "Student & staff": "forest",
  "Attendance & classes": "teal",
  "Fees & payroll": "clay",
  "Exams & reports": "ochre",
  "Communication": "sky",
  "Platform": "slate",
};

export function ModuleCatalogue({ items }: { items: Feature[] }) {
  const [active, setActive] = useState<Category>("All");

  const modules = useMemo(
    () =>
      items.map((item) => ({
        item,
        Icon: moduleIcons[item[1]] ?? Widget3Icon,
        category: categoryByTitle[item[1]] ?? ("Platform" as const),
      })),
    [items],
  );

  const counts = useMemo(() => {
    const next = new Map<Category, number>([["All", modules.length]]);
    for (const module of modules) {
      next.set(module.category, (next.get(module.category) ?? 0) + 1);
    }
    return next;
  }, [modules]);

  const visible =
    active === "All"
      ? modules
      : modules.filter((module) => module.category === active);

  return (
    <div className="module-catalogue">
      <div className="filter-row" role="group" aria-label="Filter modules by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="filter-chip"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
          >
            {category}
            <span>{counts.get(category) ?? 0}</span>
          </button>
        ))}
      </div>
      <div className="module-grid" aria-live="polite">
        {visible.map(({ item, Icon, category }) => {
          const [, title, description, planned] = item;
          const tone = toneByCategory[category];
          return (
            <article key={title} className={`module-card tone-${tone}`}>
              <span className="icon-tile">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="module-foot">
                <span className="module-cat">{category}</span>
                {planned && <span className="planned-pill">Planned</span>}
              </div>
            </article>
          );
        })}
      </div>
      <p className="module-note">
        Modules marked Planned need implementation or integration confirmation
        before release.
      </p>
    </div>
  );
}
