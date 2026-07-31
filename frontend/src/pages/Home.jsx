import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import "../App.css";

const features = [
  {
    icon: Search,
    title: "Smart Product Search",
    description:
      "Search products naturally using your budget, preferred brand, features, and use case.",
  },
  {
    icon: Sparkles,
    title: "Personalized Recommendations",
    description:
      "Receive relevant suggestions with clear explanations and product-match insights.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Policy Answers",
    description:
      "Ask questions about returns, warranties, delivery, and refunds using RAG-powered assistance.",
  },
];

function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-500/20">
            <Bot size={24} />
          </div>

          <div>
            <p className="text-xl font-bold tracking-tight">CartWise</p>
            <p className="text-xs text-slate-400">Shop smarter with AI</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="#features" className="transition hover:text-white">
            Features
          </a>

          <a href="#about" className="transition hover:text-white">
            About
          </a>

          <button
            type="button"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 font-medium transition hover:bg-white/10"
          >
            Sign in
          </button>
        </div>
      </nav>

      <section className="relative mx-auto grid min-h-[78vh] max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:px-8">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-200">
            <Sparkles size={16} />
            AI-powered shopping intelligence
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Find the right product,
            <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              without endless searching.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            CartWise understands your budget, requirements, and preferences to
            help you discover, compare, and select products through natural
            conversations.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/products"
              className="group flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 px-7 py-4 font-semibold shadow-xl shadow-violet-600/20 transition hover:-translate-y-0.5"
            >
              Start shopping

              <ArrowRight
                size={19}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#features"
              className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-7 py-4 font-semibold transition hover:bg-white/10"
            >
              Explore features
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-12 rounded-full bg-violet-600/10 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                  <Bot size={21} />
                </div>

                <div>
                  <p className="font-semibold">CartWise Assistant</p>
                  <p className="text-xs text-emerald-400">● Online</p>
                </div>
              </div>

              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">
                Powered by Llama
              </span>
            </div>

            <div className="space-y-5 py-4">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-violet-600 px-5 py-4 text-sm leading-6">
                Suggest a reliable laptop for programming under ₹60,000.
              </div>

              <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-5 py-4">
                <p className="mb-2 text-sm font-semibold text-violet-300">
                  CartWise recommendation
                </p>

                <p className="text-sm leading-6 text-slate-300">
                  I found suitable laptops with at least 16 GB RAM, SSD storage,
                  and modern processors. I can compare their performance,
                  battery life, and value for money.
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-white/5 p-3">
                    <p className="font-semibold text-white">94%</p>
                    <p className="mt-1 text-slate-500">Budget match</p>
                  </div>

                  <div className="rounded-xl bg-white/5 p-3">
                    <p className="font-semibold text-white">91%</p>
                    <p className="mt-1 text-slate-500">Feature match</p>
                  </div>

                  <div className="rounded-xl bg-white/5 p-3">
                    <p className="font-semibold text-white">92%</p>
                    <p className="mt-1 text-slate-500">Overall match</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
              <input
                type="text"
                placeholder="Describe what you want to buy..."
                className="w-full bg-transparent px-2 text-sm text-white outline-none placeholder:text-slate-500"
              />

              <button
                type="button"
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 transition hover:bg-violet-500"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="mx-auto max-w-7xl px-6 pb-24 pt-12 lg:px-8"
      >
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            Core features
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            A smarter way to make purchase decisions
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-3xl border border-white/10 bg-white/[0.035] p-7 transition hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.06]"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
                <Icon size={23} />
              </div>

              <h3 className="text-xl font-semibold">{title}</h3>

              <p className="mt-3 leading-7 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="border-t border-white/10 bg-white/[0.02]"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              About CartWise
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              AI assistance for smarter product discovery
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              CartWise combines product data, intelligent recommendations, and
              policy-based answers to help users make confident purchase
              decisions without manually browsing dozens of products.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;