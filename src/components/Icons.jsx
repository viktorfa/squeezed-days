const base = {
  width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
};

export const ChevronLeft = () => (
  <svg {...base}><path d="M15 18l-6-6 6-6" /></svg>
);

export const ChevronRight = () => (
  <svg {...base}><path d="M9 18l6-6-6-6" /></svg>
);

export const Logo = () => (
  <div className="logo" aria-hidden="true">
    <span style={{ background: '#5B6370' }} />
    <span style={{ background: '#F28C3A' }} />
    <span style={{ background: '#2456A6' }} />
  </div>
);
