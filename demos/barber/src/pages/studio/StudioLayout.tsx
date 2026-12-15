import { NavLink, Route, Routes } from "react-router-dom";
import { BarChart3, CalendarDays, CreditCard, LayoutDashboard, MessageSquare, Settings as Cog, Users } from "lucide-react";
import { DemoBar } from "../../components/DemoBar";
import { Logo } from "../../components/Logo";
import { useDemo } from "../../lib/store";
import { Overview } from "./Overview";
import { Diary } from "./Diary";
import { Customers, CustomerDetail } from "./Customers";
import { Messages } from "./Messages";
import { Payments } from "./Payments";
import { Reports } from "./Reports";
import { SettingsPage } from "./Settings";

const NAV = [
  { to: "/studio", end: true, label: "Today", icon: LayoutDashboard },
  { to: "/studio/diary", label: "Diary", icon: CalendarDays },
  { to: "/studio/customers", label: "Customers", icon: Users },
  { to: "/studio/messages", label: "Messages", icon: MessageSquare },
  { to: "/studio/payments", label: "Payments", icon: CreditCard },
  { to: "/studio/reports", label: "Reports", icon: BarChart3 },
  { to: "/studio/settings", label: "Settings", icon: Cog },
];

export default function StudioLayout() {
  const vertical = useDemo((s) => s.vertical);
  return (
    <div className="studio">
      <DemoBar />
      <div className="studio__body">
        <aside className="studio__nav">
          <div className="studio__brand"><Logo vertical={vertical} compact /><span className="serif">Halden &amp; Co.</span></div>
          <nav aria-label="Back office">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end}><n.icon size={17} aria-hidden="true" /><span>{n.label}</span></NavLink>
            ))}
          </nav>
          <p className="studio__note">Sample data. Everything here works: change a booking, take a payment, skip the clock.</p>
        </aside>
        <main className="studio__main" id="main">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="diary" element={<Diary />} />
            <Route path="customers" element={<Customers />} />
            <Route path="customers/:id" element={<CustomerDetail />} />
            <Route path="messages" element={<Messages />} />
            <Route path="payments" element={<Payments />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
