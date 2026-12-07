export default function LayerInfoM({ no, title, en, desc, depth, theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <div className={`layer-info-m ${isDark ? 'layer-info-m-dark' : ''}`}>
      <div className="layer-info-m-head">
        <span className="layer-info-m-no">{no}</span>
        <span className="layer-info-m-name">{title}</span>
      </div>
      <span className="layer-info-m-en">{en}</span>
      <div className="layer-info-m-divider" />
      <p className="layer-info-m-desc">{desc}</p>
      <span className="layer-info-m-depth">{depth}</span>
    </div>
  );
}
