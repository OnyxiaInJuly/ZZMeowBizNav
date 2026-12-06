import SolutionCard from '../components/SolutionCard';

export default function AgentsScreen({ onHome, onBack }) {
  return (
    <div className="agents-screen">
      <div className="agents-banner" />

      <div className="layer-header agents-header">
        <div className="layer-breadcrumb">
          <span onClick={onHome}>L00 总览</span>
          <span className="layer-breadcrumb-sep"> / </span>
          <span onClick={onBack}>L02 智能体解决方案</span>
          <span className="layer-breadcrumb-sep"> / </span>
          <span className="layer-breadcrumb-current">Agents</span>
        </div>
        <div className="layer-brand">
          <div className="layer-brand-mark" />
          <span className="layer-brand-text">ZaZaMeow</span>
        </div>
      </div>

      <div className="agents-body">
        <div className="agents-intro">
          <h2 className="agents-title">Agents 智能体应用</h2>
          <span className="agents-en">AGENTS / AUTONOMOUS TASK EXECUTION</span>
          <p className="agents-desc">
            面向具体业务岗位的自主智能体，可按岗位开箱配置，也可在平台上自定义编排。
          </p>
        </div>

        <div className="agents-list">
          <span className="layer-list-header">SUB-ITEMS / 04</span>
          <div className="agents-grid">
            <SolutionCard
              no="01."
              title="客服 Agent"
              en="SERVICE AGENT"
              desc="全渠道咨询接待、工单流转与服务质检"
              recommended
            />
            <SolutionCard
              no="02."
              title="办公 Agent"
              en="WORK AGENT"
              desc="文档处理、会议纪要与企业知识库问答"
            />
            <SolutionCard
              no="03."
              title="研发 Agent"
              en="DEV AGENT"
              desc="代码生成、评审与自动化测试的全流程协同"
            />
            <SolutionCard
              no="04."
              title="营销 Agent"
              en="MARKETING AGENT"
              desc="内容生成、投放优化与线索培育"
            />
          </div>
        </div>
      </div>

      <span className="layer-page">P.08 / 08</span>
    </div>
  );
}
