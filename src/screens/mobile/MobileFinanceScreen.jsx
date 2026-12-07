import LayerInfoM from '../../components/mobile/LayerInfoM';
import NavRowM from '../../components/mobile/NavRowM';

export default function MobileFinanceScreen({ onHome, onBack }) {
  return (
    <div className="mobile-layer-screen">
      <div className="mobile-layer-img" style={{ backgroundImage: 'url(/ink-side-light.png)' }} />

      <div className="mobile-layer-header">
        <div className="mobile-layer-breadcrumb">
          <span onClick={onHome}>L00 总览</span>
          <span className="mobile-layer-breadcrumb-sep">/</span>
          <span onClick={onBack}>L01 行业解决方案</span>
          <span className="mobile-layer-breadcrumb-sep">/</span>
          <span className="mobile-layer-breadcrumb-current">金融</span>
        </div>
        <div className="mobile-layer-brand">
          <div className="mobile-layer-brand-mark" />
          <span className="mobile-layer-brand-text">ZaZaMeow</span>
        </div>
      </div>

      <LayerInfoM
        no="01."
        title="金融"
        en="FINANCE"
        desc="面向银行、证券与保险机构的智能化解决方案，覆盖风控、投顾、客服与合规四大核心场景。"
        depth="DEPTH 02 / 05"
      />

      <span className="mobile-layer-list-header">SOLUTIONS / 04</span>
      <div className="mobile-layer-rows">
        <NavRowM no="01." title="智能风控" desc="实时交易反欺诈、信用评估与风险预警" />
        <NavRowM no="02." title="智能投顾" desc="用户画像驱动的资产配置与投研辅助" />
        <NavRowM no="03." title="智能客服" desc="7×24 全渠道业务咨询与办理" />
        <NavRowM no="04." title="合规审核" desc="合同与信息披露文件的自动审查" />
      </div>

      <span className="mobile-layer-page">P.07 / 08</span>
    </div>
  );
}
