"use client";

import Image from "next/image";
import { useState } from "react";

const navItems = [
  {
    label: "Dashboard",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 13h8V3H3v10z" />
        <path d="M13 21h8V11h-8v10z" />
        <path d="M3 21h8v-6H3v6z" />
      </svg>
    ),
  },
  {
    label: "Reports",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h18v18H3V3z" />
        <path d="M9 3v18" />
        <path d="M15 3v18" />
      </svg>
    ),
  },
  {
    label: "Documents",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
      </svg>
    ),
  },
  {
    label: "History",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v6h6" />
        <path d="M21 21v-6h-6" />
        <path d="M3 15v6h6" />
        <path d="M21 9V3h-6" />
      </svg>
    ),
  },
  {
    label: "Contacts",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: "Settings",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08A1.65 1.65 0 0 0 9 4.09V4a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

const bottomItems = [
  {
    label: "Settings",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08A1.65 1.65 0 0 0 9 4.09V4a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    label: "Logout",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <path d="M21 12H9" />
      </svg>
    ),
  },
];

function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside className="flex h-screen w-20 flex-col justify-between rounded-r-3xl bg-white shadow-[0_10px_38px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col items-center gap-6 pt-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0f8b50] to-[#1cc48f] text-white shadow-sm">
          <span className="text-lg font-bold">Q</span>
        </div>

        <nav className="flex flex-col items-center gap-3">
          {navItems.map((item) => {
            const isActive = item.label === active;
            return (
              <button
                key={item.label}
                type="button"
                aria-label={item.label}
                onClick={() => setActive(item.label)}
                className={`flex h-12 w-12 items-center justify-center rounded-2xl transition ${
                  isActive
                    ? "bg-[#0f8b50] text-white shadow-lg"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                {item.icon}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col items-center gap-3 pb-8">
        <div className="h-px w-10 bg-slate-200" />
        {bottomItems.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-label={item.label}
            className="flex h-12 w-12 items-center justify-center rounded-2xl text-slate-500 transition hover:bg-slate-100"
          >
            {item.icon}
          </button>
        ))}
      </div>
    </aside>
  );
}

function SmallBadge({ label, value, variant }: { label: string; value: string; variant?: "green" | "gray" }) {
  const base = "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold";
  const colors =
    variant === "green"
      ? "bg-[#def7e5] text-[#0b6c4a]"
      : "bg-slate-100 text-slate-700";
  return <span className={`${base} ${colors}`}>{value}</span>;
}

function PaymentGoalCard() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Payment Goal</p>
          <p className="text-xs text-slate-400">Total amount goal</p>
        </div>
        <button className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200" type="button" aria-label="Open">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </header>

      <div className="mt-6 space-y-5">
        <div className="rounded-2xl bg-gradient-to-br from-[#0f8b50] to-[#1cc48f] p-5 text-white shadow-[0_10px_30px_rgba(15,139,80,0.25)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide opacity-90">VISA</p>
              <p className="mt-3 text-3xl font-semibold">$ 78,989.09</p>
            </div>
            <div className="text-right text-xs">
              <p className="tracking-widest">**** 909090</p>
              <p className="mt-3">EXP 09/26</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
          <div>
            <p className="text-sm font-semibold text-slate-600">Weekly Revenue</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">+3,945 USD</p>
          </div>
          <SmallBadge label="growth" value="+12.8%" variant="green" />
        </div>
      </div>
    </section>
  );
}

function EngagementRateCard() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const values = [2200, 3400, 2800, 4800, 4300, 3800];

  const max = Math.max(...values);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Engagement Rate</p>
          <p className="text-xs text-slate-400">Monthly</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-slate-100 p-1">
          <button className="rounded-full px-3 py-1 text-xs font-semibold text-slate-600">Monthly</button>
          <button className="rounded-full bg-[#0f8b50] px-3 py-1 text-xs font-semibold text-white">Annually</button>
        </div>
      </div>

      <div className="mt-6 flex items-end justify-between gap-3">
        {values.map((value, index) => {
          const height = 40 + (value / max) * 80;
          const isActive = index === 3;
          return (
            <div key={index} className="flex flex-col items-center gap-2">
              <div
                className={`relative flex h-24 w-6 items-end rounded-full transition-all ${
                  isActive ? "bg-[#0f8b50]" : "bg-[#c7eed6]"
                }`}
                style={{ height: `${height}px` }}
              >
                {isActive && (
                  <span className="absolute -top-7 rounded-full bg-[#0c5d3f] px-2 py-1 text-[10px] font-semibold text-white">
                    +17.8%
                  </span>
                )}
                <div className="h-full w-full rounded-full bg-current" />
              </div>
              <span className="text-[10px] font-semibold text-slate-500">{months[index]}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PaymentGoalChartCard() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Payment Goal</p>
          <p className="text-xs text-slate-400">Total amount goal</p>
        </div>
        <button className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200" type="button" aria-label="Open">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </header>

      <div className="mt-6 flex items-center justify-between gap-6">
        <div>
          <p className="text-3xl font-semibold text-slate-900">$32,678.90</p>
          <p className="mt-1 text-sm text-slate-500">Total Balance</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-full bg-[#0f8b50] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#0a6d4a]" type="button">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
            </span>
            Send
          </button>
          <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50" type="button">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
            </span>
            Receive
          </button>
        </div>
      </div>

      <div className="mt-6">
        <svg viewBox="0 0 360 120" className="h-28 w-full">
          <defs>
            <linearGradient id="lineGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,90 C60,70 120,55 180,70 C240,85 300,55 360,70"
            stroke="#10b981"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M0,90 C60,70 120,55 180,70 C240,85 300,55 360,70 L360,120 L0,120 Z"
            fill="url(#lineGradient)"
          />
        </svg>
      </div>
    </section>
  );
}

function PaymentHistoryTable() {
  const rows = [
    { name: "Dribbble Design", date: "16 Jun 2025", time: "10:30 PM", status: "Successful", amount: "89,345.23 USD", change: "+18.67%" },
    { name: "Google Pay", date: "15 Jun 2025", time: "11:45 PM", status: "Successful", amount: "12,345.89 USD", change: "+9.34%" },
    { name: "Amazon Shopping", date: "14 Jun 2025", time: "10:15 PM", status: "Successful", amount: "32,123.67 USD", change: "+12.23%" },
  ];

  return (
    <section className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-sm backdrop-blur">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Payment History</p>
          <p className="text-xs text-slate-400">Recent payments history</p>
        </div>
        <button className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200" type="button" aria-label="Open">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </header>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100 bg-white">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name} className="border-b last:border-b-0 border-slate-100">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#0f8b50] to-[#1cc48f]" />
                    <div>
                      <p className="font-semibold text-slate-800">{row.name}</p>
                      <p className="text-xs text-slate-400">{row.change}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-600">{row.date}</td>
                <td className="px-4 py-4 text-slate-600">{row.time}</td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center rounded-full bg-[#def7e5] px-3 py-1 text-xs font-semibold text-[#0b6c4a]">
                    <span className="mr-2 h-2 w-2 rounded-full bg-[#0f8b50]" />
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-right font-semibold text-slate-800">{row.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function StatsCard() {
  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500">Amount of credit</p>
            <p className="text-xs text-slate-400">Total refund amount with fee</p>
          </div>
          <button className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200" type="button" aria-label="Open">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="text-3xl font-semibold text-slate-900">$8,945.89</p>
            <SmallBadge label="growth" value="+12.8%" variant="green" />
          </div>
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-[#0f8b50] to-[#1cc48f]" />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500">Mandatory Payments</p>
            <p className="text-xs text-slate-400">Recent payments</p>
          </div>
          <button className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200" type="button" aria-label="Open">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <div className="flex -space-x-3">
            <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-900" />
            <div className="h-10 w-10 rounded-full border-2 border-white bg-[#0f8b50]" />
            <div className="h-10 w-10 rounded-full border-2 border-white bg-[#1cc48f]" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs font-semibold text-slate-700">
              +2
            </div>
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-600">Recent payments</p>
            <p className="text-xs text-slate-400">Automatic payments scheduled</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f6f8ff] text-slate-900">
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900">Welcome Back, Sujon</h1>
              <p className="mt-2 text-sm text-slate-500">Here is what's happening with your projects today.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
                <span className="hidden sm:inline">29 Jun, 2025</span>
                <span className="text-slate-400">-</span>
                <span className="hidden sm:inline">29 August, 2025</span>
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 7l4-4 4 4" />
                  <path d="M8 17l4 4 4-4" />
                </svg>
              </button>
              <button className="flex items-center gap-2 rounded-full border border-[#0f8b50] bg-white px-5 py-2 text-sm font-semibold text-[#0f8b50] shadow-sm hover:bg-[#ecfff4]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0f8b50] text-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
                </span>
                Add New Wallet
              </button>
            </div>
          </header>

          <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-12">
            <div className="xl:col-span-3">
              <PaymentGoalCard />
            </div>
            <div className="xl:col-span-6">
              <EngagementRateCard />
            </div>
            <div className="xl:col-span-3">
              <PaymentGoalChartCard />
            </div>

            <div className="xl:col-span-8">
              <PaymentHistoryTable />
            </div>
            <div className="xl:col-span-4">
              <StatsCard />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
