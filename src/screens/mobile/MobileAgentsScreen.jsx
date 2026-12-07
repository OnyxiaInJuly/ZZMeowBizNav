import CardM from '../../components/mobile/CardM';

export default function MobileAgentsScreen({ onHome, onBack }) {
  return (
    <div className="mobile-agents-screen">
      <div className="mobile-agents-banner" />

      <div className="mobile-layer-header mobile-agents-header">
        <div className="mobile-layer-breadcrumb">
          <span onClick={onHome}>L00 总览</span>
          <span className="mobile-layer-breadcrumb-sep">/</span>
          <span onClick={onBack}>L02 智能体解决方案</span>
          <span className="mobile-layer-breadcrumb-sep">/</span>
          <span className="mobile-layer-breadcrumb-current">Agents</span>
        </div>
      </div>

      <div className="mobile-agents-body">
        <h2 className="mobile-agents-title">Agents 智能体应用</h2>
        <span className="mobile-agents-en">AGENTS / AUTONOMOUS TASK EXECUTION</span>
        <p className="mobile-agents-desc">面向具体业务岗位的自主智能体，可按岗位开箱配置，也可在平台上自定义编排。</p>

        <span className="mobile-layer-list-header">SUB-ITEMS / 04</span>
        <div className="mobile-agents-cards">
          <CardM no="01." title="客服 Agent" en="SERVICE AGENT" desc="全渠道咨询接待、工单流转与服务质检" recommended />
          <CardM no="02." title="办公 Agent" en="WORK AGENT" desc="文档处理、会议纪要与企业知识库问答" />
          <CardM no="03." title="研发 Agent" en="DEV AGENT" desc="代码生成、评审与自动化测试的全流程协同" />
          <CardM no="04." title="营销 Agent" en="MARKETING AGENT" desc="内容生成、投放优化与线索培育" />
        </div>
      </div>

      <span className="mobile-layer-page">P.08 / 08</span>
    </div>
  );
}
