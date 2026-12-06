export default function NavRow({ no, title, desc, theme = 'light', size = 'normal', onClick }) {
  const isDark = theme === 'dark';
  return (
    <div
      onClick={onClick}
      className={`nav-row ${isDark ? 'nav-row-dark' : ''} ${size === 'tall' ? 'nav-row-tall' : ''} ${onClick ? 'nav-row-clickable' : ''}`}
    >
      <span className="nav-row-no">{no}</span>
      <span className="nav-row-title">{title}</span>
      <span className="nav-row-desc">{desc}</span>
      <svg className="nav-row-arrow" width="24" height="12" viewBox="0 0 24 12" fill="none">
        <path d="M0 6H22M22 6L18 1M22 6L18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
