import PageHeader from "../components/PageHeader";

export default function AIAgent() {
  return (
    <div>
      <PageHeader title="AI Agent Configuration" subtitle="Control how the AI sounds, behaves, and escalates during calls" />
      <div className="px-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5 space-y-4">
          <h3 className="font-semibold text-[15px]">Voice & Language</h3>
          <div>
            <label className="text-xs font-medium text-[var(--color-muted)]">Voice</label>
            <select className="mt-1 w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm">
              <option>Female — Tamil/English (warm)</option>
              <option>Male — Tamil/English (formal)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--color-muted)]">Default language</label>
            <div className="flex gap-2 mt-1">
              {["Tamil", "English", "Tanglish (auto-detect)"].map((l, i) => (
                <button key={l} className={`text-xs px-3 py-1.5 rounded-full border ${i === 2 ? "bg-[var(--color-ink)] text-white border-[var(--color-ink)]" : "border-[var(--color-border)]"}`}>{l}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--color-muted)]">Greeting script</label>
            <textarea rows={3} defaultValue="Vanakkam! Sri Lakshmi Stores la irundhu pesuren. Enna order pannanum?" className="mt-1 w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
          </div>
        </div>

        <div className="card p-5 space-y-4">
          <h3 className="font-semibold text-[15px]">Business Hours & Escalation</h3>
          <div className="flex items-center justify-between text-sm">
            <span>Business hours</span>
            <span className="text-[var(--color-muted)]">8:00 AM – 9:30 PM</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>Outside-hours response</span>
            <span className="text-[var(--color-muted)]">"Shop closed, will call back" + WhatsApp</span>
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--color-muted)]">Transfer to human after</label>
            <select className="mt-1 w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm">
              <option>2 failed item matches in a row</option>
              <option>1 failed item match</option>
              <option>Never (always offer WhatsApp fallback)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--color-muted)]">Max order value requiring manual approval</label>
            <input defaultValue="₹10,000" className="mt-1 w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
          </div>
        </div>

        <div className="card p-5 lg:col-span-2">
          <h3 className="font-semibold text-[15px] mb-3">Upsell & Cross-sell Items</h3>
          <p className="text-sm text-[var(--color-muted)] mb-3">AI will mention these naturally when relevant during a call.</p>
          <div className="flex flex-wrap gap-2">
            {["Sunflower Oil 5L combo", "Tea Powder", "Festival sweets box", "Toilet Soap dozen pack"].map((t) => (
              <span key={t} className="text-xs bg-[var(--color-saffron-light)] text-amber-800 px-3 py-1.5 rounded-full">{t} ✕</span>
            ))}
            <button className="text-xs border border-dashed border-[var(--color-border)] px-3 py-1.5 rounded-full text-[var(--color-muted)]">+ Add item</button>
          </div>
        </div>
      </div>
      <div className="px-8 mt-5">
        <button className="bg-[var(--color-trust)] text-white text-sm font-medium px-5 py-2.5 rounded-xl">Save Configuration</button>
      </div>
      <div className="h-8" />
    </div>
  );
}
