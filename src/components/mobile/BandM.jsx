export default function BandM({ no, title, en, desc, current = false, onClick }) {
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
        <p className="band-m-desc">{desc}</p>
      </div>
    </div>
  );
}
