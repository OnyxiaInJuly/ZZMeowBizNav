import LayerInfoM from '../../components/mobile/LayerInfoM';
import NavRowM from '../../components/mobile/NavRowM';

export default function MobileLayerScreen({ id, layer, theme = 'light', onHome, onItemClick }) {
  const isDark = theme === 'dark';
  return (
    <div className={`mobile-layer-screen ${isDark ? 'mobile-layer-screen-dark' : ''}`}>
      <div className="mobile-layer-img" style={{ backgroundImage: isDark ? 'url(/tech-dark.png)' : 'url(/ink-side-light.png)' }} />
      {isDark && <div className="mobile-layer-img-fade" />}

      <div className="mobile-layer-header">
        <div className="mobile-layer-breadcrumb" onClick={onHome}>
          <span>L00 总览</span>
          <span className="mobile-layer-breadcrumb-sep">/</span>
          <span className="mobile-layer-breadcrumb-current">{layer.no} {layer.title}</span>
        </div>
        <div className="mobile-layer-brand">
          <div className="mobile-layer-brand-mark" />
          <span className="mobile-layer-brand-text">ZaZaMeow</span>
        </div>
      </div>

      <LayerInfoM
        no={layer.no}
        title={layer.title}
        en={layer.en}
        desc={layer.desc}
        depth={layer.depth}
        theme={theme}
      />

      <span className="mobile-layer-list-header">{layer.listHeader}</span>
      <div className="mobile-layer-rows">
        {layer.items.map((item, idx) => (
          <NavRowM
            key={idx}
            no={item.no}
            title={item.title}
            desc={item.desc}
            theme={theme}
            onClick={item.onClick ? () => onItemClick(item.onClick) : undefined}
          />
        ))}
      </div>

      <span className="mobile-layer-page">{layer.page}</span>
    </div>
  );
}
