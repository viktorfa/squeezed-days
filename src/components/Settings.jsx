export default function Settings({ t, s, set }) {
  return (
    <div className="card settings">
      <div className="stack-2">
        <span className="settings__q">{t.q}</span>
        <span className="muted small">{t.qSub}</span>
      </div>
      <div className="n-options">
        {[1, 2, 3, 4, 5].map((v) => (
          <button
            key={v}
            type="button"
            className={'n-option' + (v === s.n ? ' is-on' : v > 3 ? ' is-wide' : '')}
            aria-pressed={v === s.n}
            onClick={() => set({ n: v })}
          >
            <span className="n-option__num">{v}</span>
            <span className="n-option__sub">{t.optSub(v)}</span>
          </button>
        ))}
      </div>
      <span className="muted small">{t.explain(s.n)}</span>
      <div className="settings__extra">
        <span className="muted small">{t.alsoOff}</span>
        {['xmas', 'nye', 'ewed'].map((k) => (
          <label key={k} className="check">
            <input type="checkbox" checked={!!s[k]} onChange={() => set({ [k]: !s[k] })} />
            {t[k]}
          </label>
        ))}
        <label className="check check--shift">
          <input type="checkbox" checked={!!s.turnus} onChange={() => set({ turnus: !s.turnus })} />
          {t.shiftCheck}
        </label>
      </div>
    </div>
  );
}
