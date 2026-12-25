import type { ReactNode } from "react";
import Header from "./Header";
import Sky from "./Sky";
import Link from "./Link";
import ExpandAll from "./ExpandAll";
import Projects from "./Projects";
import { about, clubs, contact, contactText as ct, education as ed, experience as xp, hero, method, principle as pr, projects, scenes, skills, ui, type Lang, type T } from "./content";

/** Numéro de section, titre et trace qui se dessine au défilement. */
function Head({ n, title, intro, children }: { n: number; title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="head">
      <div className="mark"><span>0{n}</span><i />{children}</div>
      <h2>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
    </div>
  );
}

export default function Portfolio({ lang }: { lang: Lang }) {
  const t = (x: T) => x[lang];
  return (
    <>
      <Header lang={lang} />
      <Sky pause={t(ui.pause)} play={t(ui.play)} />
      <main id="top">
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-text">
              <h1>{hero.title.map((l) => <span key={l.fr}>{t(l)}</span>)}</h1>
              <p className="intro">{t(hero.text)}</p>
              <p className="acts">
                <a className="btn full" href="#projets">{t(hero.work)}</a>
                <a className="btn" href="#methode">{t(hero.method)}</a>
                <a href="/CV.pdf">{t(hero.cv)}</a>
              </p>
              <ul className="stats">{hero.stats.map((s) => <li key={s.label.fr}><b>{s.n}</b>{t(s.label)}</li>)}</ul>
            </div>
            <div className="portrait">
              <img src="/photo.webp" width="760" height="852" alt={t(hero.alt)} />
            </div>
          </div>
          <div className="scene hero-sky" data-scene="free" />
        </section>

        <section id="a-propos">
          <div className="wrap">
            <div className="two about">
              <Head n={1} title={t(about.title)} />
              <div><p className="intro">{t(about.lead)}</p><blockquote>{t(about.quote)}</blockquote><p>{t(about.text)}</p></div>
            </div>
            <details>
              <summary>{t(about.more)}</summary>
              <div className="three">{about.fields.map((f) => <div key={f.h.fr}><h3>{t(f.h)}</h3><p>{t(f.p)}</p></div>)}</div>
            </details>
          </div>
        </section>

        <section id="principe" className="white">
          <div className="wrap">
            <div className="two">
              <Head n={2} title={t(pr.title)} />
              <p className="intro">{t(pr.text)}</p>
            </div>
            <div className="scene tall" data-scene="principle" />
            <Link cut={t(pr.cut)} restore={t(pr.restore)} label={t(pr.meter)} />
            <details>
              <summary>{t(pr.how)}</summary>
              <div className="three">{pr.steps.map((s) => <div key={s.h.fr}><h3>{t(s.h)}</h3><p>{t(s.p)}</p></div>)}</div>
            </details>
          </div>
        </section>

        <section id="competences">
          <div className="wrap">
            <Head n={3} title={t(skills.title)} intro={t(skills.intro)}><ExpandAll target="competences" open={t(ui.openAll)} close={t(ui.closeAll)} /></Head>
            <div className="scene tall" data-scene="network">
              <span className="tag hub">ERP</span>
              {scenes.nodes.map((n, i) => <span key={n.fr} className={`tag node n${i}`}>{t(n)}</span>)}
            </div>
            <div className="skills">
              {skills.groups.map((g) => (
                <div key={g.h.fr}>
                  <h3>{t(g.h)}</h3>
                  <ul>{g.items.map((s) => <li key={s.fr}>{t(s)}</li>)}</ul>
                  <details><summary>{t(ui.detail)}</summary><p>{t(g.detail)}</p></details>
                </div>
              ))}
              <div>
                <h3>{t(skills.langTitle)}</h3>
                <ul>{skills.langs.map(([a, b]) => <li key={a.fr}>{t(a)}<small>{t(b)}</small></li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section id="methode" className="white">
          <div className="wrap two">
            <div className="stick"><Head n={4} title={t(method.title)} intro={t(method.intro)}><ExpandAll target="methode" open={t(ui.openAll)} close={t(ui.closeAll)} /></Head></div>
            <div className="list">
              {method.steps.map((s, i) => (
                <details key={s.h.fr} open={i === 0}>
                  <summary><span className="num">{i + 1}</span><b>{t(s.h)}</b></summary>
                  <p className="inset">{t(s.p)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="experiences">
          <div className="wrap">
            <Head n={5} title={t(xp.title)} intro={t(xp.intro)}><ExpandAll target="experiences" open={t(ui.openAll)} close={t(ui.closeAll)} /></Head>
            <div className="scene" data-scene="transfer">
              <span className="tag left">{t(scenes.site)} 1</span><span className="tag right">{t(scenes.site)} 2</span>
            </div>
            <div className="list">
              {xp.items.map((x) => (
                <details key={x.name}>
                  <summary><span className="who"><b>{x.name}</b><small>{t(x.role)}</small></span><span className="when">{t(x.date)}</span></summary>
                  <div className="three">
                    <div><h3>{t(xp.labels.problem)}</h3><p>{t(x.problem)}</p></div>
                    <div><h3>{t(xp.labels.did)}</h3><ul className="dash-list">{x.points.map((p) => <li key={p.fr}>{t(p)}</li>)}</ul></div>
                    <div><h3>{t(xp.labels.result)}</h3><p>{t(x.result)}</p><ul className="tags">{x.tags.map((g) => <li key={g}>{g}</li>)}</ul></div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="projets" className="white">
          <div className="wrap">
            <Head n={6} title={t(projects.title)} intro={t(projects.intro)} />
            <div className="scene" data-scene="edi">
              <span className="tag left low">{t(scenes.system)} A</span><span className="tag right low">{t(scenes.system)} B</span>
              <span className="tag mid up">ORDERS</span><span className="tag mid down">ORDRSP</span>
            </div>
            <Projects lang={lang} />
          </div>
        </section>

        <section id="formation">
          <div className="wrap">
            <Head n={7} title={t(ed.title)} />
            <ol className="trail">
              {ed.items.map((e) => <li key={e.h.fr}><h3>{t(e.h)}</h3><p>{t(e.s)}</p><p className="muted">{t(e.p)}</p></li>)}
            </ol>
            <div className="scene" data-scene="bars" />
            <details open>
              <summary>{t(ed.works)}</summary>
              <div className="two even">{ed.work.map((w) => <div key={w.h.fr}><h3>{t(w.h)}</h3><p>{t(w.p)}</p></div>)}</div>
            </details>
            <h3 className="sub">{t(ed.certs)}</h3>
            <ul className="certs">
              {ed.cert.map((c) => <li key={c.h}><b>{c.h}</b><span className="muted">{t(c.by)}</span>{c.href && <a href={c.href}>{t(ed.verify)}</a>}</li>)}
            </ul>
          </div>
        </section>

        <section id="engagement" className="white">
          <div className="wrap">
            <Head n={8} title={t(clubs.title)} />
            <div className="three ruled">{clubs.items.map((c) => <div key={c.h.fr}><h3>{t(c.h)}</h3><p className="muted">{t(c.s)}</p></div>)}</div>
          </div>
        </section>
        <div className="scene rest" data-scene="rest" />
      </main>

      <footer id="contact" className="deep">
        <div className="wrap">
          <div className="two even">
            <h2>{t(ct.title)}</h2>
            <div>
              <a className="mail" href={`mailto:${contact.email}`}>{contact.email}</a>
              <dl className="lines">
                <div><dt>{t(ct.phone)}</dt><dd><a href={`tel:${contact.phone.replaceAll(" ", "")}`}>{contact.phone}</a></dd></div>
                <div><dt>LinkedIn</dt><dd><a href={contact.linkedin}>rihem-ben-othmen</a></dd></div>
                <div><dt>GitHub</dt><dd><a href={contact.github}>Rihem10</a></dd></div>
                <div><dt>{t(ct.city)}</dt><dd>{t(ct.cityV)}</dd></div>
              </dl>
              <a className="btn cream" href="/CV.pdf">{t(ct.cv)}</a>
            </div>
          </div>
          <p className="end-line"><span>Rihem Ben Othmen</span><a href="#top">{t(ui.top)}</a></p>
        </div>
      </footer>
    </>
  );
}
