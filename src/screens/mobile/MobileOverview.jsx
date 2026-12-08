import BandM from '../../components/mobile/BandM';

export default function MobileOverview({ onNavigate }) {
  return (
    <div className="mobile-overview-screen">
      <div className="mobile-overview-bg" />
      <div className="mobile-overview-scrim" />

      <div className="mobile-overview-header">
        <div className="mobile-overview-brand">
          <div className="mobile-overview-brand-mark" />
          <span className="mobile-overview-brand-text">ZaZaMeow</span>
        </div>
        <span className="mobile-overview-meta">SOLUTION STACK / 2025</span>
      </div>

      <div className="mobile-overview-hero">
        <p className="mobile-overview-quote">从业务到算力，一层一世界</p>
        <h1 className="mobile-overview-title">AI智算，所需皆应</h1>
        <span className="mobile-overview-en">LAYERED BUSINESS NAVIGATION</span>
        <div className="mobile-overview-accent" />
      </div>

      <div className="mobile-overview-footer">
        <span className="mobile-overview-depth">DEPTH 00 / 05</span>
        <span className="mobile-overview-page">P.01 / 08</span>
      </div>

      <div className="mobile-overview-bands">
        <BandM no="L01" title="行业地图" en="INDUSTRIES" desc="面向金融、政务、医疗、制造、教育、能源等行业的业务解决方案" current onClick={() => onNavigate('l1')} />
        <BandM no="L02" title="智能体解决方案" en="APPLICATIONS" desc="Agents、MaaS、APIs 三类应用形态，连接模型能力与业务场景" onClick={() => onNavigate('l2')} />
        <BandM no="L03" title="算力服务" en="APP INFRA" desc="云服务、PaaS 平台与 Agents Infra，承载应用的构建与运行" onClick={() => onNavigate('l3')} />
        <BandM no="L04" title="硬件设备" en="HARDWARE" desc="AI 服务器、推理一体机与边缘设备，提供底层算力载体" onClick={() => onNavigate('l4')} />
        <BandM no="L05" title="基础设施" en="INFRASTRUCTURE" desc="数据中心、骨干网络与电力制冷，支撑全栈稳定运行" onClick={() => onNavigate('l5')} />
      </div>
    </div>
  );
}
