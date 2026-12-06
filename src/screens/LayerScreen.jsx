import LayerInfo from '../components/LayerInfo';
import NavRow from '../components/NavRow';

export default function LayerScreen({ id, layer, onHome, onItemClick, theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <div className={`layer-screen ${isDark ? 'layer-screen-dark' : ''}`}>
      <div className="layer-bg" style={{ backgroundImage: isDark ? 'none' : 'url(/ink-side-light.png)' }} />
      {isDark && <div className="layer-dark-bg" style={{ backgroundImage: 'url(/tech-dark.png)' }} />}
      {isDark && <div className="layer-dark-fade" />}

      <div className="layer-header">
        <div className="layer-breadcrumb" onClick={onHome}>
          <span>L00 总览</span>
          <span className="layer-breadcrumb-sep"> / </span>
          <span className="layer-breadcrumb-current">{layer.no} {layer.title}</span>
        </div>
        <div className={`layer-brand ${isDark ? 'layer-brand-dark' : ''}`}>
          <div className="layer-brand-mark" />
          <span className="layer-brand-text">ZaZaMeow</span>
        </div>
      </div>

      <div className="layer-body">
        <LayerInfo
          no={layer.no}
          title={layer.title}
          en={layer.en}
          desc={layer.desc}
          depth={layer.depth}
          theme={theme}
        />

        <div className="layer-list">
          <span className="layer-list-header">{layer.listHeader}</span>
          <div className="layer-rows">
            {layer.items.map((item, idx) => (
              <NavRow
                key={idx}
                no={item.no}
                title={item.title}
                desc={item.desc}
                theme={theme}
                size={item.size}
                onClick={item.onClick ? () => onItemClick(item.onClick) : undefined}
              />
            ))}
          </div>
        </div>
      </div>

      <span className="layer-page">{layer.page}</span>
    </div>
  );
}
