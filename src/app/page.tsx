"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ companyName: "", foundingStory: "", foundersBackground: "", mission: "", teamSize: "", milestones: "", values: "", awards: "", locations: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const generate = async () => {
    if (!form.companyName) { setError("Company name is required."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Error"); return; }
      setResult(data.result);
    } catch { setError("Failed to generate."); } finally { setLoading(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-3">About Us Page Generator</h1>
          <p className="text-slate-400">Build trust and emotional connection with compelling company narratives.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Company Name *</label>
              <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="e.g., Acme Corp"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Founding Story</label>
              <textarea name="foundingStory" value={form.foundingStory} onChange={handleChange} rows={2}
                placeholder="How was the company started? What problem were you solving?"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none resize-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Founders' Backgrounds</label>
              <input name="foundersBackground" value={form.foundersBackground} onChange={handleChange}
                placeholder="e.g., Former Google engineers, lifelong entrepreneurs"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Company Mission</label>
              <input name="mission" value={form.mission} onChange={handleChange}
                placeholder="e.g., Make project management delightful"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Team Size</label>
                <input name="teamSize" value={form.teamSize} onChange={handleChange} placeholder="e.g., 45 people"
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Location(s)</label>
                <input name="locations" value={form.locations} onChange={handleChange} placeholder="e.g., San Francisco + Remote"
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Company Milestones</label>
              <input name="milestones" value={form.milestones} onChange={handleChange}
                placeholder="e.g., Founded 2020, Series A 2022, 10K customers 2024"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Values</label>
              <input name="values" value={form.values} onChange={handleChange}
                placeholder="e.g., Customer obsession, Radical transparency, Continuous learning"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Awards / Recognition</label>
              <input name="awards" value={form.awards} onChange={handleChange} placeholder="e.g., Fast Company Most Innovative 2024"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-900 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating..." : "Generate About Us Page"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-indigo-300">Page Copy</h2>
              {result && <button onClick={copy} className="text-sm text-indigo-400 hover:text-indigo-300 border border-indigo-500/40 px-3 py-1 rounded-lg">{copied ? "✓ Copied" : "Copy"}</button>}
            </div>
            <div className="flex-1 bg-slate-800/50 rounded-xl p-5 overflow-y-auto max-h-[600px]">
              {result ? <pre className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed">{result}</pre> : (
                <div className="flex items-center justify-center h-full text-slate-500"><p>Copy will appear here...</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
