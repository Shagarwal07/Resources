import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "../_components/ContactForm";

const FAQS = [
  { q: "How fast can you start?", a: "Most new discovery sprints kick off within 1–2 weeks of scoping." },
  { q: "Do you work with existing codebases?", a: "Yes — we regularly audit and refactor existing React and Next.js apps." },
  { q: "Is backend integration included?", a: "This experiment focuses on client-side forms and validation only." },
];

export default function Exp4ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[#c86d44]">Contact</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14332b] sm:text-4xl">
          Tell us what you’re building.
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Submit the form to test required fields, email/phone format, and accessible error focus.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ContactForm />
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#14332b]">Direct details</h2>
            <ul className="mt-4 space-y-3 text-sm text-stone-700">
              <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-[#c86d44]" aria-hidden="true" /><span>hello@bluepeak.studio</span></li>
              <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-[#c86d44]" aria-hidden="true" /><span>+1 555 010 2030</span></li>
              <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-[#c86d44]" aria-hidden="true" /><span>Pier 9, Harbour District</span></li>
            </ul>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#14332b]">FAQ</h2>
            <dl className="mt-4 space-y-4">
              {FAQS.map((item) => (
                <div key={item.q}>
                  <dt className="text-sm font-semibold text-stone-900">{item.q}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-stone-600">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
