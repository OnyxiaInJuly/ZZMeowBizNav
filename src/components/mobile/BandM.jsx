const FireIconM = () => (
  <svg className="band-m-ql-hot" width="8" height="8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C10.5 4 9 6.5 9 9c0 1.5.5 2.5 1.5 3.5-1-.5-2-1.5-2.5-2.5C6.5 12.5 6 15 6 17c0 3.5 2.5 6.5 6 6.5s6-3 6-6.5c0-2-.5-4.5-2-7-.5 1-1.5 2-2.5 2.5 1-1 1.5-2 1.5-3.5 0-2.5-1.5-5-3-7z" />
  </svg>
);

export default function BandM({ no, title, en, desc, current = false, onClick, ql1, ql2, ql3, ql4, ql5, ql6, hot1, hot3, links }) {
  const showLinks = !!links;
  const showQl4 = showLinks && (links === 'four' || links === 'five' || links === 'six');
  const showQl5 = showLinks && (links === 'five' || links === 'six');
  const showQl6 = showLinks && links === 'six';

  return (
    <div onClick={onClick} className={`band-m ${current ? 'band-m-current' : ''} ${onClick ? 'band-m-clickable' : ''}`}>
      {current && <div className="band-m-bar" />}
      <div className="band-m-inner">
        <div className="band-m-head">
          <span className="band-m-no">{no}</span>
          <span className="band-m-name">{title}</span>
          <span className="band-m-en">{en}</span>
          <span className="band-m-spacer" />
          <span className="band-m-enter">进入</span>
          <svg className="band-m-arrow" width="18" height="10" viewBox="0 0 18 10" fill="none">
            <path d="M0 5H16M16 5L13 1M16 5L13 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {showLinks && (
          <div className="band-m-links">
            <span className="band-m-ql">{ql1}{hot1 && <FireIconM />}</span>
            <span className="band-m-ql">{ql2}</span>
            <span className="band-m-ql">{ql3}{hot3 && <FireIconM />}</span>
            {showQl4 && <span className="band-m-ql">{ql4}</span>}
            {showQl5 && <span className="band-m-ql">{ql5}</span>}
            {showQl6 && <span className="band-m-ql">{ql6}</span>}
          </div>
        )}
        <p className="band-m-desc">{desc}</p>
      </div>
    </div>
  );
}
