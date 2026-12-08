import { useState } from "react";
import { useAuth } from "../auth";
import { BedBoard } from "../components/BedBoard";
import { Icon } from "../components/Icon";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import "./Home.css";
import { COMPARE, FAQ, FEATURES, GROUPS, PHASES, PLANS, PRINCIPLES, ROLES, SECURITY, STATUS, TRUST } from "../content";

export default function Home() {
  const { user } = useAuth();
  const [group, setGroup] = useState("all");
  const cta = user ? { to: "/app", label: "Open dashboard" } : { to: "/signup", label: "Create your hostel" };
  const shown = group === "all" ? FEATURES : FEATURES.filter((f) => f.group === group);
  const countOf = (g) => (g === "all" ? FEATURES.length : FEATURES.filter((f) => f.group === g).length);

  return (
    <>
      <div className="brandbar" />
      <Navbar user={user} cta={cta} />

      <main>
        <section className="hero-dark">
          <div className="wrap hero">
            <div>
              <h1>Every bed, bill and meal, in one clear view.</h1>
              <p className="lead">
                HamroHostel gives owners, wardens, cooks, accountants, residents and guardians one connected
                place to run admissions, rent, attendance, food and safety. Built for hostels in Nepal.
              </p>
              <div className="actions">
                <Button to={cta.to} variant="light" size="lg">{cta.label}</Button>
                <Button href="#features" variant="outline-light" size="lg">Explore features</Button>
              </div>
              <p className="fine">The Starter plan is free. No card needed.</p>
            </div>
            <div className="hero-visual">
              <BedBoard />
              <div className="chip chip-a">
                <span className="chip-icon"><Icon name="meal" size={18} /></span>
                <div><strong>38 of 41</strong><small>dinner confirmed</small></div>
              </div>
              <div className="chip chip-b">
                <span className="chip-icon amber"><Icon name="receipt" size={18} /></span>
                <div><strong>6 residents</strong><small>rent due this week</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-bar">
          <div className="wrap trust">
            {TRUST.map(([icon, title, text]) => (
              <div key={title} className="trust-item">
                <span className="icon-tile sm"><Icon name={icon} size={20} /></span>
                <div><strong>{title}</strong><p>{text}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="section wrap">
          <div className="sec-head">
            <h2>From registers and chat threads to one connected system</h2>
            <p>Most hostels run on paper and messages. Here is what changes for each person who uses yours.</p>
          </div>
          <div className="compare">
            <div className="compare-row compare-head"><span>Who</span><span>Today</span><span>With HamroHostel</span></div>
            {COMPARE.map(([who, today, withUs]) => (
              <div className="compare-row" key={who}>
                <strong>{who}</strong>
                <span className="today">{today}</span>
                <span className="with"><i className="dot"><Icon name="check" size={12} /></i>{withUs}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="features">
          <div className="wrap section">
            <div className="sec-head">
              <h2>Everything your hostel needs, and what comes next</h2>
              <p>Available features are live in your workspace today. Next and Planned features follow our roadmap.</p>
            </div>
            <div className="tabs" role="group" aria-label="Filter features">
              {GROUPS.map(([id, label]) => (
                <button key={id} className="tab" aria-pressed={group === id} onClick={() => setGroup(id)}>
                  {label}<small>{countOf(id)}</small>
                </button>
              ))}
            </div>
            <div className="fgrid">
              {shown.map((f) => (
                <article className="fcard" key={f.title}>
                  <div className="fcard-top">
                    <span className="icon-tile"><Icon name={f.icon} /></span>
                    <Badge tone={f.status}>{STATUS[f.status]}</Badge>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <details>
                    <summary>Key functions <Icon name="chevron" size={18} /></summary>
                    <ul>{f.fns.map((x) => <li key={x}>{x}</li>)}</ul>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap">
          <div className="sec-head">
            <h2>Up and running in three steps</h2>
          </div>
          <ol className="how-steps">
            {[["Create your hostel", "Sign up with your phone number. It takes about a minute."],
              ["Add rooms and beds", "Describe your buildings, floors and room types."],
              ["Admit residents", "Assign beds, issue invoices and start recording payments."]].map(([t, d], i) => (
              <li key={t}><span className="how-no">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </section>

        <section id="roles" className="band">
          <div className="wrap section">
            <div className="sec-head">
              <h2>Everyone sees what they need, and nothing more.</h2>
              <p>Ten roles, each with its own view and permissions, enforced on the server.</p>
            </div>
            <dl className="roles">
              {ROLES.map(([icon, role, text]) => (
                <div key={role}>
                  <span className="icon-tile dark"><Icon name={icon} size={20} /></span>
                  <dt>{role}</dt><dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="pricing" className="section wrap">
          <div className="sec-head">
            <h2>Simple pricing that grows with your hostel</h2>
            <p>Start free and upgrade when you need more residents or features. Prices are per month.</p>
          </div>
          <div className="plans">
            {PLANS.map((p) => (
              <div className={`plan${p.name === "Starter" ? " hl" : ""}`} key={p.name}>
                <h3>{p.name}</h3>
                <p className="plan-for">{p.for}</p>
                <p className="price">{p.price}{p.price.startsWith("NPR") && <small> / month</small>}</p>
                <ul>{p.items.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
                <Button to={cta.to} variant={p.name === "Starter" ? "primary" : "ghost"}>{p.price === "Free" ? "Start free" : "Get started"}</Button>
              </div>
            ))}
          </div>
          <ul className="principles">{PRINCIPLES.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
          <p className="fine dark">Prices are indicative and will be confirmed at launch.</p>
        </section>

        <section id="security" className="security">
          <div className="wrap section">
            <div className="sec-head">
              <h2>Built to be trusted with resident data</h2>
              <p>Hostels hold personal details, guardian contacts, identity documents and payment records. We treat privacy as a requirement, not an add-on.</p>
            </div>
            <ul className="items three">
              {SECURITY.map(([icon, title, text]) => (
                <li key={title}><span className="icon-tile"><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section wrap">
          <div className="sec-head">
            <h2>What we are building, in order</h2>
            <p>A dependable core first, then intelligence, then growth.</p>
          </div>
          <ol className="how-steps four">
            {PHASES.map(([t, when, d], i) => (
              <li key={t}><span className="how-no">{i + 1}</span><h3>{t}</h3><small>{when}</small><p>{d}</p></li>
            ))}
          </ol>
        </section>

        <section id="faq" className="faq-wrap">
          <div className="wrap section split">
            <div className="sticky"><h2>Questions owners ask</h2></div>
            <div className="faq">
              {FAQ.map(([q, a]) => (
                <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap final">
          <div className="final-card">
            <h2>Set up your first hostel today.</h2>
            <p>Create an account, add your rooms and see your whole hostel at a glance.</p>
            <Button to={cta.to} variant="light" size="lg">{cta.label}</Button>
          </div>
        </section>
      </main>

      <Footer user={user} />
    </>
  );
}
