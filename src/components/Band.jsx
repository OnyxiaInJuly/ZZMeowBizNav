export default function Band({ no, title, en, desc, theme = 'light', current = false, onClick }) {
  const isDark = theme === 'dark';
  return (
    <div
      onClick={onClick}
      className={`band ${isDark ? 'band-dark' : ''} ${current ? 'band-current' : ''} ${onClick ? 'band-clickable' : ''}`}
    >
      {current && <div className="band-bar" />}
      <div className="band-inner">
        <span className="band-no">{no}</span>
        <div className="band-namecol">
          <span className="band-name">{title}</span>
          <span className="band-en">{en}</span>
        </div>
        <span className="band-desc">{desc}</span>
        <span className="band-enter">进入</span>
        <svg className="band-arrow" width="26" height="12" viewBox="0 0 26 12" fill="none">
          <path d="M0 6H24M24 6L19 1M24 6L19 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
