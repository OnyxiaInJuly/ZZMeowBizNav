import Band from '../components/Band';

export default function Overview({ onNavigate }) {
  return (
    <div className="overview-screen">
      <div className="overview-bg" />
      <div className="overview-scrim" />

      <div className="overview-header">
        <div className="overview-brand">
          <div className="overview-brand-mark" />
          <span className="overview-brand-text">ZaZaMeow</span>
        </div>
        <span className="overview-meta">SOLUTION STACK / 2025</span>
      </div>

      <div className="overview-hero">
        <p className="overview-quote">从业务到算力，一层一世界</p>
        <h1 className="overview-title">AI智算，所需皆应</h1>
        <span className="overview-en">LAYERED BUSINESS NAVIGATION</span>
        <div className="overview-accent" />
      </div>

      <div className="overview-footer">
        <span className="overview-depth">DEPTH 00 / 05</span>
        <span className="overview-page">P.01 / 08</span>
      </div>

      <div className="overview-bands">
        <Band
          no="L01"
          title="行业地图"
          en="INDUSTRIES"
          desc="面向金融、政务、医疗、制造、教育、能源等行业的业务解决方案"
          theme="dark"
          current
          onClick={() => onNavigate('l1')}
        />
        <Band
          no="L02"
          title="智能体解决方案"
          en="APPLICATIONS"
          desc="Agents、MaaS、APIs 三类应用形态，连接模型能力与业务场景"
          theme="dark"
          onClick={() => onNavigate('l2')}
        />
        <Band
          no="L03"
          title="算力服务"
          en="APP INFRA"
          desc="云服务、PaaS 平台与 Agents Infra，承载应用的构建与运行"
          theme="dark"
          onClick={() => onNavigate('l3')}
        />
        <Band
          no="L04"
          title="硬件设备"
          en="HARDWARE"
          desc="AI 服务器、推理一体机与边缘设备，提供底层算力载体"
          theme="dark"
          onClick={() => onNavigate('l4')}
        />
        <Band
          no="L05"
          title="基础设施"
          en="INFRASTRUCTURE"
          desc="数据中心、骨干网络与电力制冷，支撑全栈稳定运行"
          theme="dark"
          onClick={() => onNavigate('l5')}
        />
      </div>
    </div>
  );
}
