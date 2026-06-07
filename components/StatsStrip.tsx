export default function StatsStrip() {
  const stats = [
    { k: 'AI-first', v: 'GEO marketing built for answer engines, not just blue links' },
    { k: '0-click', v: 'Content engineered for summaries, snippets & citations' },
    { k: '4+', v: 'ChatGPT, Gemini, Claude & Perplexity optimization in one system' },
    { k: 'Global', v: 'A remote-first GEO agency for India & worldwide brands' },
  ];

  return (
    <div className="strip">
      <div className="strip-inner wrap" style={{ paddingLeft: 0, paddingRight: 0 }}>
        {stats.map((s) => (
          <div key={s.k} className="stat">
            <div className="k">{s.k}</div>
            <div className="v">{s.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
