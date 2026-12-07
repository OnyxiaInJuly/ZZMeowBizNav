import { useState } from 'react';
import useIsMobile from './hooks/useIsMobile';

import Overview from './screens/Overview';
import LayerScreen from './screens/LayerScreen';
import FinanceScreen from './screens/FinanceScreen';
import AgentsScreen from './screens/AgentsScreen';

import MobileOverview from './screens/mobile/MobileOverview';
import MobileLayerScreen from './screens/mobile/MobileLayerScreen';
import MobileFinanceScreen from './screens/mobile/MobileFinanceScreen';
import MobileAgentsScreen from './screens/mobile/MobileAgentsScreen';

const layers = {
  l1: {
    no: 'L01',
    title: '行业解决方案',
    en: 'INDUSTRIES',
    desc: '从行业场景出发，将 AI 能力封装为可直接落地的业务解决方案，覆盖金融、政务、医疗、制造、教育与能源六大行业。',
    depth: 'DEPTH 01 / 05',
    listHeader: 'SUB-ITEMS / 06',
    page: 'P.02 / 08',
    items: [
      { no: '01.', title: '金融', desc: '智能风控、智能投顾与合规审核的一体化方案', onClick: 'finance' },
      { no: '02.', title: '政务', desc: '一网通办、城市治理与政务知识问答' },
      { no: '03.', title: '医疗', desc: '辅助诊断、病历质控与患者随访服务' },
      { no: '04.', title: '制造', desc: '工业视觉质检与设备预测性维护' },
      { no: '05.', title: '教育', desc: '个性化学习助手与教研资源生成' },
      { no: '06.', title: '能源', desc: '电网调度优化与巡检作业智能化' },
    ],
  },
  l2: {
    no: 'L02',
    title: '智能体解决方案',
    en: 'APPLICATIONS',
    desc: '以 Agents、MaaS 与 APIs 三种形态交付模型能力，让业务团队以合适的集成深度调用智能。',
    depth: 'DEPTH 02 / 05',
    listHeader: 'SUB-ITEMS / 03',
    page: 'P.03 / 08',
    items: [
      { no: '01.', title: 'Agents 智能体应用', desc: '面向具体岗位的自主任务执行体，覆盖客服、办公、研发与营销场景', onClick: 'agents', size: 'tall' },
      { no: '02.', title: 'MaaS 模型即服务', desc: '模型托管、精调与推理加速的一站式平台，按效果持续迭代', size: 'tall' },
      { no: '03.', title: 'APIs 开放接口', desc: '标准化模型与工具接口，按量计费，分钟级接入现有系统', size: 'tall' },
    ],
  },
  l3: {
    no: 'L03',
    title: '算力服务',
    en: 'APP INFRA',
    desc: '云服务、PaaS 与 Agents Infra 共同构成应用的运行底座，负责弹性伸缩、编排调度与运行时保障。',
    depth: 'DEPTH 03 / 05',
    listHeader: 'SUB-ITEMS / 03',
    page: 'P.04 / 08',
    items: [
      { no: '01.', title: '云服务', desc: '弹性算力、对象存储与全球加速网络，支撑业务高峰', size: 'tall' },
      { no: '02.', title: 'PaaS 平台', desc: '容器编排、DevOps 流水线与中间件全家桶', size: 'tall' },
      { no: '03.', title: 'Agents Infra', desc: '记忆、工具调用、沙箱执行与多智能体编排运行时', size: 'tall' },
    ],
  },
  l4: {
    no: 'L04',
    title: '硬件设备',
    en: 'HARDWARE',
    desc: '自研与合作硬件承载推理与训练负载，从数据中心服务器到边缘侧一体机按需部署。',
    depth: 'DEPTH 04 / 05',
    listHeader: 'SUB-ITEMS / 04',
    page: 'P.05 / 08',
    items: [
      { no: '01.', title: 'AI 服务器', desc: '高密度 GPU 训练与推理服务器' },
      { no: '02.', title: '推理一体机', desc: '开箱即用的私有化部署整机' },
      { no: '03.', title: '边缘计算设备', desc: '面向产线与门店的低时延边缘节点' },
      { no: '04.', title: '网络互联设备', desc: '高速交换与无损网络组网方案' },
    ],
  },
  l5: {
    no: 'L05',
    title: '基础设施',
    en: 'INFRASTRUCTURE',
    desc: '数据中心、骨干网络与电力制冷构成全栈基石，保障算力供给的稳定性、安全性与可持续性。',
    depth: 'DEPTH 05 / 05',
    listHeader: 'SUB-ITEMS / 04',
    page: 'P.06 / 08',
    items: [
      { no: '01.', title: '数据中心', desc: '自建与合建 Tier III+ 高标准机房' },
      { no: '02.', title: '骨干网络', desc: '低时延多云互联与专线接入' },
      { no: '03.', title: '电力与制冷', desc: '绿电直供与液冷散热系统' },
      { no: '04.', title: '安全合规', desc: '等保四级认证与数据主权保障' },
    ],
  },
};

function App() {
  const isMobile = useIsMobile();
  const [screen, setScreen] = useState('overview');
  const [transition, setTransition] = useState('');
  const [prevScreen, setPrevScreen] = useState(null);

  const navigate = (target) => {
    if (target === screen) return;
    setPrevScreen(screen);
    setTransition('slide');
    setScreen(target);
    setTimeout(() => {
      setPrevScreen(null);
      setTransition('');
    }, 280);
  };

  const goBack = (target) => {
    setPrevScreen(screen);
    setTransition('slide-back');
    setScreen(target);
    setTimeout(() => {
      setPrevScreen(null);
      setTransition('');
    }, 280);
  };

  const renderScreen = (key) => {
    if (isMobile) {
      switch (key) {
        case 'overview':
          return <MobileOverview onNavigate={navigate} />;
        case 'finance':
          return <MobileFinanceScreen onHome={() => goBack('overview')} onBack={() => goBack('l1')} />;
        case 'agents':
          return <MobileAgentsScreen onHome={() => goBack('overview')} onBack={() => goBack('l2')} />;
        default:
          return (
            <MobileLayerScreen
              id={key}
              layer={layers[key]}
              theme={key === 'l5' ? 'dark' : 'light'}
              onHome={() => goBack('overview')}
              onItemClick={navigate}
            />
          );
      }
    }

    switch (key) {
      case 'overview':
        return <Overview onNavigate={navigate} />;
      case 'finance':
        return <FinanceScreen onHome={() => goBack('overview')} onBack={() => goBack('l1')} />;
      case 'agents':
        return <AgentsScreen onHome={() => goBack('overview')} onBack={() => goBack('l2')} />;
      default:
        return (
          <LayerScreen
            id={key}
            layer={layers[key]}
            theme={key === 'l5' ? 'dark' : 'light'}
            onHome={() => goBack('overview')}
            onItemClick={navigate}
          />
        );
    }
  };

  return (
    <div className="app">
      {prevScreen && (
        <div className={`screen ${transition === 'slide' ? 'slide-exit' : 'slide-back-exit'}`}>
          {renderScreen(prevScreen)}
        </div>
      )}
      <div className={`screen ${transition === 'slide' ? 'slide-enter' : transition === 'slide-back' ? 'slide-back-enter' : ''}`}>
        {renderScreen(screen)}
      </div>
    </div>
  );
}

export default App;
