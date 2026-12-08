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
          ql1="DSH"
          ql2="WorkBuddy"
          ql3="豆包工作"
          hot3
          ql4="千问办公"
          ql5="KIMI"
          ql6="Evomap"
          links="six"
        />
        <Band
          no="L03"
          title="算力服务"
          en="APP INFRA"
          desc="云服务、PaaS 平台与 Agents Infra，承载应用的构建与运行"
          theme="dark"
          onClick={() => onNavigate('l3')}
          ql1="Token 量贩"
          hot1
          ql2="沙箱"
          ql3="Agent 可观测"
          ql4="GPU"
          links="four"
        />
        <Band
          no="L04"
          title="硬件设备"
          en="HARDWARE"
          desc="AI 服务器、推理一体机与边缘设备，提供底层算力载体"
          theme="dark"
          onClick={() => onNavigate('l4')}
          ql1="昇腾"
          hot1
          ql2="Nvidia"
          ql3="AI 服务器"
          ql4="推理一体机"
          ql5="边缘算力"
          links="five"
        />
        <Band
          no="L05"
          title="基础设施"
          en="INFRASTRUCTURE"
          desc="数据中心、骨干网络与电力制冷，支撑全栈稳定运行"
          theme="dark"
          onClick={() => onNavigate('l5')}
          ql1="用电"
          hot1
          ql2="网络建设"
          ql3="IDC"
          links="three"
        />
      </div>
    </div>
  );
}
