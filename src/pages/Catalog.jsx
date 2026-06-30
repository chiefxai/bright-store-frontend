import { useState } from "react";
import { Plus, Search, AlertTriangle } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { products as initial } from "../lib/mockData";
import { inr } from "../lib/format";

export default function Catalog() {
  const [products, setProducts] = useState(initial);
  const [q, setQ] = useState("");
  const filtered = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader
        title="Catalog / Inventory"
        subtitle="Products the AI matches against during calls — keep stock accurate to avoid overselling"
        action={
          <button className="bg-[var(--color-trust)] text-white text-sm font-medium px-4 py-2.5 rounded-xl flex items-center gap-2">
            <Plus size={16} /> Add Product
          </button>
        }
      />
      <div className="px-8">
        <div className="relative max-w-sm mb-4">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[var(--color-border)] bg-white outline-none focus:border-[var(--color-trust)]"
          />
        </div>
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[var(--color-muted)] border-b border-[var(--color-border)]">
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Unit</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-[var(--color-muted)]">{p.brand}</div>
                  </td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{p.category}</td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{p.unit}</td>
                  <td className="px-4 py-3 font-medium">{inr(p.price)}</td>
                  <td className="px-4 py-3">
                    <span className={p.lowStock ? "text-[var(--color-danger)] font-medium flex items-center gap-1" : ""}>
                      {p.lowStock && <AlertTriangle size={13} />}
                      {p.stock} {p.unit}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-xs text-[var(--color-indigo)] font-medium">Edit</button>
                  </td>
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
