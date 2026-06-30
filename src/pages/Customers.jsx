import { useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { customers } from "../lib/mockData";
import { inr } from "../lib/format";

export default function Customers() {
  const [q, setQ] = useState("");
  const filtered = customers.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()) || c.locality.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader title="Customers" subtitle="Everyone who has called, WhatsApp'd, or ordered from the shop" />
      <div className="px-8">
        <div className="relative max-w-sm mb-4">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name or locality"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[var(--color-border)] bg-white outline-none focus:border-[var(--color-trust)]"
          />
        </div>
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[var(--color-muted)] border-b border-[var(--color-border)]">
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Locality</th>
                <th className="px-4 py-3 font-medium">Lifetime Value</th>
                <th className="px-4 py-3 font-medium">Khata Balance</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <Link to={`/customers/${c.id}`} className="font-medium text-[var(--color-indigo)]">{c.name}</Link>
                    <div className="text-xs text-[var(--color-muted)]">{c.phone}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${c.type === "Wholesale" ? "bg-[var(--color-saffron-light)] text-amber-800" : "bg-gray-100 text-gray-700"}`}>{c.type}</span>
                  </td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{c.locality}</td>
                  <td className="px-4 py-3 font-medium">{inr(c.ltv)}</td>
                  <td className="px-4 py-3">{c.khata > 0 ? <span className="text-[var(--color-danger)] font-medium">{inr(c.khata)}</span> : <span className="text-[var(--color-muted)]">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="h-8" />
    </div>
  );
}
