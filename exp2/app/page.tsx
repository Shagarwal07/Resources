"use client";

import { useEffect } from "react";

const STATS = [
  { value: "4.2B", label: "events processed / mo" },
  { value: "2,100+", label: "teams onboard" },
  { value: "312ms", label: "p95 query latency" },
  { value: "99.99%", label: "uptime SLA" },
];

const FEATURES = [
  { emoji: "⚡", title: "Live Stream Ingestion", desc: "Capture product and billing events in real time with schema validation at the edge." },
  { emoji: "🧠", title: "AI Anomaly Alerts", desc: "Spot sudden funnel drops or latency spikes automatically before customers notice." },
  { emoji: "📊", title: "Self-Serve Cohorts", desc: "Slice retention and revenue metrics by plan, region, or release version in seconds." },
  { emoji: "🔒", title: "Role-Based Access", desc: "Share curated executive boards while keeping sensitive customer fields masked." },
  { emoji: "🔌", title: "Zero-ETL Connectors", desc: "Sync cleanly with Postgres, Stripe, and warehouse tables without brittle cron jobs." },
  { emoji: "🧭", title: "Ask in Plain English", desc: "Generate verified SQL queries and board tiles from natural-language questions." },
];

const PRICING = [
  {
    tier: "Starter",
    price: "$0",
    period: "/month",
    desc: "For early product teams shipping their first telemetry.",
    items: ["Up to 1M monthly events", "3 shared dashboards", "7-day retention", "Email alerts"],
    popular: false,
    cta: "Start free",
  },
  {
    tier: "Growth",
    price: "$79",
    period: "/month",
    desc: "Built for fast-moving B2B SaaS teams scaling product analytics.",
    items: ["Up to 50M monthly events", "Unlimited dashboards", "12-month retention", "AI anomaly detection"],
    popular: true,
    cta: "Start 14-day trial",
  },
  {
    tier: "Enterprise",
    price: "$299",
    period: "/month",
    desc: "Dedicated throughput, SSO, and custom compliance guarantees.",
    items: ["Custom event volume", "SAML SSO & audit logs", "36-month retention", "99.99% uptime SLA"],
    popular: false,
    cta: "Talk to sales",
  },
];

const TESTIMONIALS = [
  {
    quote: "Nebula caught a silent checkout regression twelve minutes after deploy. That single alert paid for the entire year.",
    author: "Priya Nair",
    role: "VP Engineering, FreightPulse",
  },
  {
    quote: "Our product managers answer their own retention questions in seconds instead of filing weekly data tickets.",
    author: "Daniel Brooks",
    role: "Head of Product, LedgerFlow",
  },
  {
    quote: "Setup took twenty minutes. The mock-to-live funnel boards look crisp in every Monday leadership review.",
    author: "Meera Kapoor",
    role: "Founder, CloudDock",
  },
];

export default function Experiment2Page() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js").catch((err) => {
      console.error("Failed to load Bootstrap JS bundle:", err);
    });
  }, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark sticky-top nebula-nav py-3">
        <div className="container">
          <a className="navbar-brand fw-bold d-flex align-items-center gap-2" href="#top">
            <span className="text-warning" aria-hidden="true">◆</span>
            <span>Nebula</span>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#nebulaNavbar"
            aria-controls="nebulaNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation menu"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="nebulaNavbar">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-3">
              <li className="nav-item"><a className="nav-link" href="#features">Features</a></li>
              <li className="nav-item"><a className="nav-link" href="#pricing">Pricing</a></li>
              <li className="nav-item"><a className="nav-link" href="#testimonials">Testimonials</a></li>
              <li className="nav-item ms-lg-2">
                <a className="btn nebula-accent-btn px-3 py-2" href="#pricing">Start free</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <header id="top" className="nebula-hero py-5">
        <div className="container py-4 py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="badge rounded-pill nebula-badge-pill px-3 py-2 mb-3">
                New — AI anomaly detection
              </span>
              <h1 className="display-5 fw-bold mb-3">Analytics that answer before you ask.</h1>
              <p className="lead text-light opacity-75 mb-4">
                Nebula turns raw product events into live, trustworthy dashboards — with AI
                watching every metric so your team can focus on shipping instead of guessing.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a href="#pricing" className="btn nebula-accent-btn btn-lg px-4">Start free</a>
                <a href="#features" className="btn btn-outline-light btn-lg px-4">See how it works</a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="nebula-mock-panel p-4 shadow-lg" aria-label="Mock analytics dashboard preview">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="small font-monospace text-info">live · revenue/hr</span>
                  <span className="badge text-bg-success">+18.4%</span>
                </div>
                <div className="mb-3">
                  <div className="nebula-bar-track mb-2"><div className="nebula-bar-fill" style={{ width: "84%" }} /></div>
                  <div className="nebula-bar-track mb-2"><div className="nebula-bar-fill" style={{ width: "68%" }} /></div>
                  <div className="nebula-bar-track"><div className="nebula-bar-fill" style={{ width: "92%" }} /></div>
                </div>
                <div className="row text-center pt-3 border-top border-secondary border-opacity-50">
                  <div className="col-4"><div className="fw-bold fs-5">4.2M</div><div className="small text-light opacity-75">events</div></div>
                  <div className="col-4"><div className="fw-bold fs-5">312ms</div><div className="small text-light opacity-75">p95</div></div>
                  <div className="col-4"><div className="fw-bold fs-5">99.98%</div><div className="small text-light opacity-75">uptime</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section aria-label="Key platform metrics" className="nebula-stats-strip py-4">
        <div className="container">
          <div className="row text-center g-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="col-6 col-md-3">
                <div className="fs-3 fw-bold text-warning">{stat.value}</div>
                <div className="small text-light opacity-75">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-5 bg-white">
        <div className="container py-3">
          <div className="text-center mb-5">
            <span className="text-uppercase fw-semibold small text-secondary">Features</span>
            <h2 className="fw-bold mt-1">Everything your telemetry needs</h2>
          </div>
          <div className="row g-4">
            {FEATURES.map((feat) => (
              <div key={feat.title} className="col-12 col-md-6 col-lg-4">
                <div className="card h-100 nebula-feature-card p-4">
                  <div className="fs-2 mb-3" aria-hidden="true">{feat.emoji}</div>
                  <h3 className="h5 fw-bold">{feat.title}</h3>
                  <p className="text-secondary small mb-0">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-5 bg-light">
        <div className="container py-3">
          <div className="text-center mb-5">
            <span className="text-uppercase fw-semibold small text-secondary">Pricing</span>
            <h2 className="fw-bold mt-1">Simple, predictable plans</h2>
          </div>
          <div className="row g-4 align-items-stretch">
            {PRICING.map((plan) => (
              <div key={plan.tier} className="col-12 col-lg-4">
                <div className={`card h-100 p-4 rounded-4 ${plan.popular ? "nebula-pricing-popular bg-white" : "border"}`}>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h3 className="h5 fw-bold mb-0">{plan.tier}</h3>
                    {plan.popular && <span className="badge text-bg-warning">Popular</span>}
                  </div>
                  <div className="my-3">
                    <span className="display-6 fw-bold">{plan.price}</span>
                    <span className="text-secondary">{plan.period}</span>
                  </div>
                  <p className="small text-secondary mb-4">{plan.desc}</p>
                  <ul className="list-unstyled small mb-4 flex-grow-1">
                    {plan.items.map((item) => (
                      <li key={item} className="mb-2">✓ {item}</li>
                    ))}
                  </ul>
                  <a href="#cta" className={`btn w-100 ${plan.popular ? "nebula-accent-btn" : "btn-outline-dark"}`}>
                    {plan.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-5 bg-white">
        <div className="container py-3">
          <div className="text-center mb-4">
            <span className="text-uppercase fw-semibold small text-secondary">Testimonials</span>
            <h2 className="fw-bold mt-1">Trusted by product teams</h2>
          </div>

          <div
            id="nebulaTestimonialCarousel"
            className="carousel slide mx-auto"
            style={{ maxWidth: "44rem" }}
            data-bs-ride="carousel"
          >
            <div className="carousel-inner rounded-4 border bg-light p-4 p-md-5 text-center">
              {TESTIMONIALS.map((item, idx) => (
                <div key={item.author} className={`carousel-item ${idx === 0 ? "active" : ""}`}>
                  <blockquote className="blockquote mb-3 fs-5">“{item.quote}”</blockquote>
                  <figcaption className="blockquote-footer mb-0">
                    <strong>{item.author}</strong>, {item.role}
                  </figcaption>
                </div>
              ))}
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#nebulaTestimonialCarousel"
              data-bs-slide="prev"
              aria-label="Previous testimonial"
            >
              <span className="carousel-control-prev-icon bg-dark rounded-circle p-2" aria-hidden="true" />
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#nebulaTestimonialCarousel"
              data-bs-slide="next"
              aria-label="Next testimonial"
            >
              <span className="carousel-control-next-icon bg-dark rounded-circle p-2" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section id="cta" className="nebula-cta-band py-5 text-center">
        <div className="container py-3">
          <h2 className="fw-bold mb-2">Ready to see every metric clearly?</h2>
          <p className="opacity-75 mb-4">Connect your first event stream in minutes — no credit card required.</p>
          <a href="#top" className="btn nebula-accent-btn btn-lg px-4">Create free workspace</a>
        </div>
      </section>

      <footer className="nebula-footer py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-md-3">
              <div className="fw-bold text-white mb-2">◆ Nebula</div>
              <p className="small mb-0">Real-time B2B product analytics with built-in AI anomaly detection.</p>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="h6 text-white fw-semibold">Product</h3>
              <ul className="list-unstyled small mb-0">
                <li><a className="link-light link-opacity-75 text-decoration-none" href="#features">Features</a></li>
                <li><a className="link-light link-opacity-75 text-decoration-none" href="#pricing">Pricing</a></li>
                <li><a className="link-light link-opacity-75 text-decoration-none" href="#testimonials">Customers</a></li>
              </ul>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="h6 text-white fw-semibold">Company</h3>
              <ul className="list-unstyled small mb-0">
                <li><a className="link-light link-opacity-75 text-decoration-none" href="#top">About</a></li>
                <li><a className="link-light link-opacity-75 text-decoration-none" href="#top">Security</a></li>
                <li><a className="link-light link-opacity-75 text-decoration-none" href="#top">Status</a></li>
              </ul>
            </div>
            <div className="col-12 col-md-3">
              <h3 className="h6 text-white fw-semibold">Lab</h3>
              <ul className="list-unstyled small mb-0">
                <li><span className="small text-light opacity-75">Experiment 2 • Bootstrap 5.3</span></li>
                <li><span className="small text-light opacity-75">Standalone Service</span></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
