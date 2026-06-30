import { useParams, Link, useOutletContext } from "react-router-dom";
import { ArrowLeft, PhoneCall } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { customers, orders } from "../lib/mockData";
import { inr } from "../lib/format";

export default function CustomerDetail() {
  const { id } = useParams();
  const c = customers.find((x) => x.id === id) || customers[0];
  const history = orders.filter((o) => o.customer === c.name);
  const { triggerCall, activeCall } = useOutletContext();

  return (
    <div>
      <div className="px-8 pt-8">
        <Link to="/customers" className="text-sm text-[var(--color-muted)] flex items-center gap-1 mb-3">
          <ArrowLeft size={14} /> Back to Customers
        </Link>
      </div>
      <PageHeader
        title={c.name}
        subtitle={`${c.phone} · ${c.locality}`}
        action={
          <button
            onClick={() => triggerCall(c.phone)}
            disabled={!!activeCall}
            className="flex items-center gap-2 bg-[var(--color-indigo)] hover:opacity-90 disabled:bg-gray-300 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm disabled:cursor-not-allowed"
          >
            <PhoneCall size={15} />
            {activeCall?.phone === c.phone ? 'Calling...' : 'Call Customer'}
          </button>
        }
      />
      <div className="px-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-5">
            <h3 className="font-semibold text-[15px] mb-3">Order History</h3>
            <table className="w-full text-sm">
              <tbody>
                {history.length ? history.map((o) => (
                  <tr key={o.id} className="border-b border-[var(--color-border)] last:border-0">
                    <td className="py-2.5">{o.id}</td>
                    <td className="py-2.5 text-[var(--color-muted)]">{o.time}</td>
                    <td className="py-2.5 text-right font-medium">{inr(o.total)}</td>
                  </tr>
                )) : <tr><td className="py-3 text-[var(--color-muted)]">No orders yet.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="card p-5">
            <h3 className="font-semibold text-[15px] mb-3 flex items-center gap-2"><PhoneCall size={15} className="text-[var(--color-indigo)]" /> AI Call History</h3>
            <p className="text-sm text-[var(--color-muted)]">3 calls in the last 30 days, average duration 1m 48s, last call confidence: high.</p>
          </div>
          <div className="card p-5">
            <h3 className="font-semibold text-[15px] mb-3">Staff Notes</h3>
            <textarea className="w-full text-sm border border-[var(--color-border)] rounded-xl p-3 outline-none focus:border-[var(--color-trust)]" rows={3} placeholder="e.g. Prefers Aachi brand, calls in Tamil only" />
          </div>
        </div>
        <div className="space-y-5">
          <div className="card p-5">
            <div className="text-xs text-[var(--color-muted)]">Lifetime Value</div>
            <div className="text-2xl font-semibold mt-1">{inr(c.ltv)}</div>
          </div>
          <div className="card p-5">
            <div className="text-xs text-[var(--color-muted)]">Outstanding Khata Balance</div>
            <div className={`text-2xl font-semibold mt-1 ${c.khata > 0 ? "text-[var(--color-danger)]" : ""}`}>{inr(c.khata)}</div>
            <button className="mt-3 w-full bg-[var(--color-trust)] text-white text-sm font-medium py-2 rounded-xl">Record Payment</button>
          </div>
          <div className="card p-5">
            <div className="text-xs text-[var(--color-muted)] mb-2">Customer Type</div>
            <span className="text-xs px-2 py-1 rounded-full bg-[var(--color-saffron-light)] text-amber-800">{c.type}</span>
          </div>
        </div>
      </div>
      <div className="h-8" />
    </div>
  );
}
