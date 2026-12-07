export default function NavRowM({ no, title, desc, theme = 'light', onClick }) {
  const isDark = theme === 'dark';
  return (
    <div onClick={onClick} className={`nav-row-m ${isDark ? 'nav-row-m-dark' : ''} ${onClick ? 'nav-row-m-clickable' : ''}`}>
      <span className="nav-row-m-no">{no}</span>
      <span className="nav-row-m-title">{title}</span>
      <span className="nav-row-m-desc">{desc}</span>
      <svg className="nav-row-m-arrow" width="16" height="10" viewBox="0 0 16 10" fill="none">
        <path d="M0 5H14M14 5L11 1M14 5L11 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
