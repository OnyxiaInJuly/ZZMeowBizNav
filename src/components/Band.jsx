const FireIcon = () => (
  <svg className="band-ql-hot" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C10.5 4 9 6.5 9 9c0 1.5.5 2.5 1.5 3.5-1-.5-2-1.5-2.5-2.5C6.5 12.5 6 15 6 17c0 3.5 2.5 6.5 6 6.5s6-3 6-6.5c0-2-.5-4.5-2-7-.5 1-1.5 2-2.5 2.5 1-1 1.5-2 1.5-3.5 0-2.5-1.5-5-3-7z" />
  </svg>
);

export default function Band({ no, title, en, desc, theme = 'light', current = false, onClick, ql1, ql2, ql3, ql4, ql5, ql6, hot1, hot3, links }) {
  const isDark = theme === 'dark';
  const showLinks = !!links;
  const showQl4 = showLinks && (links === 'four' || links === 'five' || links === 'six');
  const showQl5 = showLinks && (links === 'five' || links === 'six');
  const showQl6 = showLinks && links === 'six';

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
        <div className="band-content">
          {showLinks && (
            <div className="band-links">
              <span className="band-ql">{ql1}{hot1 && <FireIcon />}</span>
              <span className="band-ql">{ql2}</span>
              <span className="band-ql">{ql3}{hot3 && <FireIcon />}</span>
              {showQl4 && <span className="band-ql">{ql4}</span>}
              {showQl5 && <span className="band-ql">{ql5}</span>}
              {showQl6 && <span className="band-ql">{ql6}</span>}
            </div>
          )}
          <span className="band-desc">{desc}</span>
        </div>
        <span className="band-enter">进入</span>
        <svg className="band-arrow" width="26" height="12" viewBox="0 0 26 12" fill="none">
          <path d="M0 6H24M24 6L19 1M24 6L19 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
