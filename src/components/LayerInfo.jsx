export default function LayerInfo({ no, title, en, desc, depth, theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <div className={`layer-info ${isDark ? 'layer-info-dark' : ''}`}>
      <span className="layer-info-no">{no}</span>
      <h2 className="layer-info-name">{title}</h2>
      <span className="layer-info-en">{en}</span>
      <div className="layer-info-divider" />
      <p className="layer-info-desc">{desc}</p>
      <span className="layer-info-depth">{depth}</span>
    </div>
  );
}
