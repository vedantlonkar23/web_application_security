import { useState } from "react";
import { topics, words } from "./data.js";

function Topic({ t }) {
  return (
    <article id={t.id} className="topic" style={{ "--c": t.color }}>
      <header>
        <span className="icon">{t.icon}</span>
        <div>
          <h2>{t.title}</h2>
          <p>{t.line}</p>
        </div>
      </header>

      <h3>Think of it like this</h3>
      <p className="box">{t.analogy}</p>

      <h3>How it happens</h3>
      <ol>{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>

      {t.kinds && (
        <ul className="kinds">
          {t.kinds.map(([a, b]) => <li key={a}><b>{a}</b> {b}</li>)}
        </ul>
      )}

      <details open>
        <summary>{t.demoTitle}</summary>
        {t.demo.map(([label, code]) => (
          <div key={label}>
            <p>{label}</p>
            <pre><code>{code}</code></pre>
          </div>
        ))}
        <p>{t.demoNote}</p>
      </details>

      <h3>How to stop it</h3>
      <ul className="fixes">
        {t.fixes.map(([a, b]) => <li key={a}><b>{a}</b> {b}</li>)}
      </ul>

      <p className="remember">Remember: {t.remember}</p>
    </article>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introError, setIntroError] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);

  if (showIntro) {
    return (
      <section className="intro" aria-label="Introduction video">
        <video
          className="intro-video"
          src="/intro.mp4"
          autoPlay
          muted
          playsInline
          controls
          onEnded={() => setShowIntro(false)}
          onError={() => setIntroError(true)}
        />
        <p className="intro-caption">
          {introError
            ? "Video "
            : ""}
        </p>
        <button className="intro-skip" type="button" onClick={() => setShowIntro(false)}>
          Continue to notes
        </button>
      </section>
    );
  }

  return (
    <>
      <nav>
        {topics.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={selectedTopic === t.id}
            onClick={() => setSelectedTopic(t.id)}
          >
            {t.short}
          </button>
        ))}
        {selectedTopic ? (
          <button type="button" onClick={() => setSelectedTopic(null)}>All topics</button>
        ) : (
          <>
            <a href="#compare">Compare</a>
            <a href="#words">Words</a>
          </>
        )}
      </nav>

      <section className="topic-links" aria-label="Jump to a security topic">
        <div className="topic-links-grid">
          {topics.map((t) => (
            <button
              key={t.id}
              type="button"
              className="topic-link"
              style={{ "--c": t.color }}
              aria-pressed={selectedTopic === t.id}
              onClick={() => setSelectedTopic(t.id)}
            >
              <span className="topic-link-icon" aria-hidden="true">{t.icon}</span>
              <span className="topic-link-title">{t.cardTitle}</span>
              <span className="topic-link-description">{t.cardLine}</span>
            </button>
          ))}
        </div>
      </section>

      <main>
        <h1>Web Application Security</h1>
        {selectedTopic && (
          <button className="all-topics" type="button" onClick={() => setSelectedTopic(null)}>
            Show all topics
          </button>
        )}
        <p className="muted">
          Easy notes to read along with the presentation. Almost every attack here comes from two
          mistakes: the site trusts what users type, or it doesn’t protect the “logged in” session.
        </p>

        {topics
          .filter((t) => selectedTopic === null || t.id === selectedTopic)
          .map((t) => <Topic key={t.id} t={t} />)}

        {selectedTopic === null && (
          <>
            <h2 id="compare" className="sec">Quick comparison</h2>
            <div className="cmp-grid">
              {topics.map((t) => (
                <div key={t.id} className="cmp" style={{ "--c": t.color }}>
                  <b>{t.title}</b>
                  <p><span>Hits:</span> {t.hits}</p>
                  <p><span>Why:</span> {t.why}</p>
                  <p><span>Defense:</span> {t.defense}</p>
                </div>
              ))}
            </div>
            <p className="takeaway">
              Never trust raw user input. Encode data before showing it. Check state-changing requests
              with CSRF tokens. Protect session cookies with HTTPS and HttpOnly.
            </p>

            <h2 id="words" className="sec">Words you’ll hear</h2>
            <dl>
              {words.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
            </dl>
          </>
        )}

        <footer>For learning in a safe test setup only. Never test sites you don’t own or have permission to test.</footer>
      </main>
    </>
  );
}
