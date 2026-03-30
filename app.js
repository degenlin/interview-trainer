// ============================================================
// DATA
// ============================================================
const MODES = {
  ib: {
    title: '投行 MD 终面', avatar: '👔',
    ivName: '陈伟', ivTitle: '董事总经理 · 高盛集团',
    ac:{skin:'#e8c090',hair:'#050200',suit:'#0f1e4a',tie:'#c0392b',bg:'#050c20',female:false},
    questions: [
      { q: '请做一个2分钟的自我介绍，突出你与金融工程岗位的匹配度。', outline: ['开头：姓名+学校+专业（15秒）','核心：2-3个相关实习/项目亮点','技能：编程/建模/金融工具','结尾：为何选择投行+职业目标'] },
      { q: '请解释 Black-Scholes 期权定价模型的核心假设，以及在实际市场中哪些假设会失效？', outline: ['列举5个核心假设','指出现实中的违背（波动率微笑等）','提及改进模型（随机波动率/跳跃扩散）','总结实际影响'] },
      { q: 'DCF 估值中，你如何确定合适的折现率（WACC）？讲讲计算步骤。', outline: ['WACC公式分拆：E/(D+E)×Re + D/(D+E)×Rd×(1-T)','股权成本（CAPM：Rf+β×ERP）','债务成本（YTM或信用利差）','资本结构权重选取原则'] },
      { q: '如果让你给一家正在亏损的初创科技公司估值，你会用什么方法？', outline: ['说明为何不适用P/E','介绍可行方法：EV/Revenue、EV/GMV','解释长期DCF的处理技巧','提及可比公司分析与风险折价'] },
      { q: '描述一次你在团队中解决复杂定量分析问题的经历（STAR法则）。', outline: ['S - 背景：项目/课题描述','T - 任务：你负责的具体部分','A - 行动：量化分析方法与工具','R - 结果：数据化的成果与影响'] },
    ]
  },
  quant: {
    title: '量化研究员面试', avatar: '🤖',
    ivName: '张伟', ivTitle: '量化研究主管 · 城堡投资集团',
    ac:{skin:'#f0d0a0',hair:'#050200',suit:'#141c2a',tie:'#2a4a8a',bg:'#060b12',female:false},
    questions: [
      { q: '解释什么是 Delta Hedging，以及为何 Gamma 会让对冲策略产生成本？', outline: ['定义Delta：期权价格对标的资产的一阶偏导','Delta中性的构建方法','Gamma的含义与对冲频率的关系','Gamma成本的量化（1/2·Γ·ΔS²）'] },
      { q: '如何用统计方法判断一个价差（Spread）是否具有均值回归特性？', outline: ['ADF检验：单位根零假设','协整检验（Engle-Granger或Johansen）','半衰期计算：AR(1)模型','实战：如何确定入场和出场阈值'] },
      { q: '用Python实现一个简单的动量策略回测，你会注意哪些避免过拟合的方法？', outline: ['策略逻辑：N日收益率信号','Walk-forward验证而非单纯回测','参数敏感性分析','Transaction cost与滑点的处理'] },
      { q: '解释VaR和CVaR的区别，并说明为什么CVaR在风险管理中更受偏好？', outline: ['VaR定义：置信度下最大损失','VaR的缺点：不满足次可加性','CVaR/ES：超过VaR部分的期望损失','监管层面（FRTB）对CVaR的采用'] },
      { q: '什么是马科维茨均值-方差优化？在实际应用中你会如何改进它？', outline: ['理论：最大化夏普比率','协方差矩阵的估计误差问题','改进：Ledoit-Wolf收缩估计','Black-Litterman模型加入主观观点'] },
    ]
  },
  risk: {
    title: '风险管理岗面试', avatar: '🛡️',
    ivName: '李莎', ivTitle: '首席风险官 · 摩根大通风险部',
    ac:{skin:'#f0d4b0',hair:'#050200',suit:'#1a2a4a',tie:'',bg:'#08101e',female:true},
    questions: [
      { q: '请解释市场风险、信用风险和操作风险各自的特点，并举例说明如何度量。', outline: ['市场风险：价格波动风险，VaR度量','信用风险：违约/降级，PD×LGD×EAD','操作风险：流程/人员/系统，AMA/BIA法','巴塞尔协议对三类风险的资本要求'] },
      { q: '什么是压力测试？请描述一个针对利率上升200BP场景的压力测试框架。', outline: ['定义：极端但合理情景下的损失评估','情景设计：平行移动vs扭曲','对债券组合的久期影响计算','信用利差扩大的二阶效应'] },
      { q: '解释久期（Duration）和凸性（Convexity）在债券风险管理中的应用。', outline: ['Macaulay久期 vs 修正久期','价格近似变化：-D×ΔY','凸性修正：+1/2×C×(ΔY)²','实战：利率风险对冲中的使用'] },
      { q: '如果一个固定收益组合的 DV01 为 500万，你如何用利率期货对冲？', outline: ['DV01定义：利率变动1bp的损失','国债期货的DV01计算','对冲比例计算：组合DV01/期货DV01','调整系数：CTD债券转换因子'] },
    ]
  },
  consult: {
    title: '咨询公司 Case 面试', avatar: '💡',
    ivName: '王磊', ivTitle: '高级经理 · 麦肯锡咨询',
    ac:{skin:'#e8c8a0',hair:'#2a1008',suit:'#1e1e2a',tie:'#3b5fb0',bg:'#0c0c14',female:false},
    questions: [
      { q: '某大型商业银行零售贷款业务利润下降20%，请分析可能的原因并提出改善建议。', outline: ['澄清问题：时间范围/业务定义','利润拆解：收入端vs成本端','收入端：NIM压缩/贷款规模/结构','成本端：拨备增加/运营成本/获客成本','给出1-3个优先建议'] },
      { q: '请估算中国信用卡市场规模（Fermi估算）。', outline: ['总人口→成年人口→有信用卡人群','人均持卡量×年消费频次','单次消费金额估算','交叉验证：与已知数据对比','敏感性分析与结论'] },
      { q: '如果你是一家私募股权基金的顾问，你会如何评估一个金融科技公司的收购价值？', outline: ['战略维度：市场规模/商业模式/护城河','财务维度：收入增长率/单位经济模型','风险维度：监管风险/技术替代风险','估值维度：可比交易/DCF/期权价值'] },
    ]
  },
  campus: {
    title: '校招 HR 面试', avatar: '😊',
    ivName: '王静', ivTitle: '人力资源经理 · 招聘负责人',
    ac:{skin:'#f0c8a0',hair:'#1a0800',suit:'#1a2a6c',tie:'',bg:'#080d2a',female:true},
    questions: [
      { q: '请做一个简单的自我介绍（1-2分钟）。', outline: ['姓名+学校+专业（5秒）','学习经历亮点：成绩/奖项/核心课程','实践经历：实习/比赛/项目（核心内容）','个人特质：与岗位匹配的2-3个关键词','结尾：为何申请此岗位'] },
      { q: '你在大学期间做过最有挑战性的项目或实习是什么？学到了什么？', outline: ['背景：项目名称/时间/团队规模','挑战：具体遇到的困难（量化）','你的贡献：采取的具体行动','结果：可量化的成果','学到的技能/思维方式'] },
      { q: '你有什么缺点？你是如何改进的？', outline: ['真实缺点（非优点伪装）','举一个具体例子说明这个缺点','你已采取/正在采取的改进措施','改进的阶段性成果','与岗位相关性：不会影响核心工作'] },
      { q: '你的职业规划是什么？3-5年后你希望发展成什么样？', outline: ['短期目标（1-2年）：入职后快速学习','中期目标（3-5年）：专业方向深耕','与公司发展的结合点','表达成长意愿和学习积极性'] },
      { q: '为什么选择我们公司而不是其他同类公司？', outline: ['公司层面：具体特点/战略/文化','岗位层面：匹配度分析','个人层面：职业规划契合点','避免：空洞的赞美，要有具体调研'] },
    ]
  },

  // ===== 银行系列 =====
  bank_corp: {
    title: '银行 对公业务面试', avatar: '🏛️',
    ivName: '李明', ivTitle: '对公业务部 资深客户经理 · 工商银行',
    ac:{skin:'#e0b880',hair:'#050200',suit:'#0f2050',tie:'#0a4a18',bg:'#050e1e',female:false},
    questions: [
      { q: '请做自我介绍，重点说明你为何适合银行对公客户经理岗位。', outline: ['学历背景与专业匹配（金融/经济/会计）','相关实习经历：银行/企业/财务类','对对公业务的理解：服务企业客户，信贷+结算+投行联动','个人特质：沟通能力、抗压能力、团队精神','结尾：为何选择该行及该岗位'] },
      { q: '请解释银行对企业发放贷款时常用的"5C原则"，并举例说明如何应用。', outline: ['Character 品格：法人征信/历史记录/道德风险','Capacity 还款能力：EBITDA、现金流覆盖比','Capital 资本实力：净资产/杠杆率','Collateral 抵押担保：抵押物评估/担保方信用','Conditions 外部条件：宏观经济/行业周期/政策环境'] },
      { q: '如果一家企业申请5000万流动资金贷款，你会从哪些维度做尽职调查？', outline: ['企业基本情况：工商/税务/法律合规','三张报表分析：资产负债/利润表/现金流量表','行业地位与竞争格局','资金用途真实性与贸易背景核查','抵押担保安排与第二还款来源','关联交易与实际控制人风险'] },
      { q: '什么是LPR利率？当前货币政策对银行净息差（NIM）有何影响？', outline: ['LPR定义：贷款市场报价利率，由MLF加点形成','贷款端：LPR下调→贷款收益率下降','存款端：存款利率自律机制同步调降','NIM压缩的内在逻辑与银行应对','政策导向：让利实体，银行保持合理利润空间'] },
      { q: '你如何理解反洗钱工作？对公业务中有哪些典型高风险场景？', outline: ['反洗钱三大义务：客户身份识别/可疑交易报告/记录保存','KYC原则：了解客户业务实质与资金来源','高风险行业：博彩/房产/贵金属/现金密集型','典型异常：频繁大额现金收付/与业务不匹配的资金流','内控机制：反洗钱合规部门/系统监控/员工培训'] },
    ]
  },

  bank_retail: {
    title: '银行 零售/理财经理面试', avatar: '🏪',
    ivName: '张慧', ivTitle: '个人金融部 理财经理 · 招商银行',
    ac:{skin:'#f4d0a8',hair:'#200808',suit:'#2a1a3a',tie:'',bg:'#0a0810',female:true},
    questions: [
      { q: '请做自我介绍，说明你为何适合理财经理/零售客户经理岗位。', outline: ['沟通表达与亲和力的具体证明','金融知识背景：理财/基金/保险基础','对目标客群的理解（中高净值个人）','实习/社团/销售类经验','职业规划：理财规划师→高端客户顾问'] },
      { q: '如何向一位风险厌恶型老年客户推荐合适的理财产品？', outline: ['第一步：KYC——了解客户风险偏好/期限/流动性需求','第二步：风险评估问卷结果定性','适合产品：货币基金/国债/大额存单/保险储蓄','核心话术：强调本金安全+收益确定性','合规要求：双录/风险揭示/不误导销售'] },
      { q: '请解释理财产品"净值化转型"的背景和影响。', outline: ['资管新规（2018年）核心要求：打破刚兑','保本型产品→净值型产品的根本变化','对银行：降低隐性背书风险，推动真资管','对客户：承担市场波动，收益不再保证','应对策略：客户教育、产品体系重构'] },
      { q: '近年来零售银行面临哪些挑战？你认为出路在哪里？', outline: ['挑战一：互联网金融（支付宝/微信）抢占支付场景','挑战二：利率市场化，存款成本上升','挑战三：客户资产向资本市场迁移','机遇：私行业务/家族财富管理/综合金融服务','数字化转型：精准营销+智能投顾+远程服务'] },
      { q: '描述一次你成功说服他人接受你建议的经历（STAR法则）。', outline: ['S - 情境：什么背景下需要说服对方','T - 任务：你的目标是什么','A - 行动：用了哪些说服策略（数据/换位思考/方案对比）','R - 结果：对方最终接受，产生了什么效果','反思：对销售/沟通有何启发'] },
    ]
  },

  bank_tech: {
    title: '银行 金融科技/数据分析面试', avatar: '💻',
    ivName: '王博', ivTitle: '科技部 数据分析岗 · 平安银行',
    ac:{skin:'#e8c890',hair:'#050200',suit:'#141e2a',tie:'#2a4a3a',bg:'#080d14',female:false},
    questions: [
      { q: '请介绍你的技术背景，重点说明在数据分析或风控建模方面的能力。', outline: ['编程语言熟练度：Python/R/SQL（具体版本/库）','数据处理经验：数据清洗/特征工程/建模','金融场景应用：信用评分/反欺诈/营销模型','工具栈：Pandas/sklearn/XGBoost/Spark等','作品/项目案例：用数字说明效果'] },
      { q: '解释逻辑回归在银行信用评分卡中的应用，以及如何评估模型效果？', outline: ['信用评分卡基本原理：WOE编码+IV筛选特征','逻辑回归输出：违约概率P→Score卡刻度','评估指标：KS统计量/AUC/Gini系数','样本问题：拒绝推断、样本时间窗口选择','模型监控：PSI分布稳定性指数'] },
      { q: '什么是A/B测试？如何在银行APP功能上线时设计一个规范的A/B实验？', outline: ['定义：随机对照实验，控制组vs实验组','假设检验框架：H0/H1，双侧还是单侧','最小样本量计算：统计功效/显著性水平','AA测试：验证分流机制无偏差','实验结束条件+辛普森悖论避免'] },
      { q: '银行反欺诈系统中常用哪些机器学习方法？各有何优劣？', outline: ['规则引擎：可解释、快速，但难应对新型欺诈','逻辑回归：可解释，适合监管要求','随机森林/XGBoost：准确率高，但黑盒','图神经网络：检测团伙欺诈关联关系','实时vs离线系统设计：毫秒级决策挑战'] },
      { q: '如果模型上线后AUC大幅下降，你会如何排查问题？', outline: ['第一步：数据管道排查——特征是否有漂移/缺失','第二步：PSI检验——特征分布与训练集对比','第三步：标签质量——正负样本定义是否变化','第四步：时间穿越排查——特征是否包含未来信息','第五步：业务变化——产品策略调整导致客群迁移'] },
    ]
  },

  bank_manager: {
    title: '银行 客户经理面试', avatar: '🤝',
    ivName: '陈磊', ivTitle: '零售银行部 资深客户经理 · 建设银行',
    ac:{skin:'#e8c090',hair:'#050200',suit:'#1a2a50',tie:'#8a1020',bg:'#080d20',female:false},
    questions: [
      { q: '请做自我介绍，重点说明你为何适合银行客户经理岗位。', outline: ['学历背景与专业匹配（金融/经济/市场营销）','相关实习或服务类工作经历','对客户经理岗位的理解：维客/拓客/综合金融服务','个人特质：亲和力/沟通能力/目标导向','结尾：对该行客户群体和产品的了解'] },
      { q: '你会如何对存量客户进行分层管理，并制定差异化的服务与营销策略？', outline: ['客户分层依据：AUM/贡献度/活跃度/产品持有数','高价值客户（私行/财富）：专人一对一服务，高频维系','中端客户（理财）：定期活动+产品升级迁移','基础客户：数字化触达+电话/短信激活','指标设计：客户留存率、AUM提升率、产品交叉持有数'] },
      { q: '当季度KPI完成率不足50%时，你会如何分析原因并调整策略？', outline: ['数据拆解：缺口来自哪个产品线/客群/渠道','原因排查：市场环境/竞品冲击/自身能力/资源支持','短期行动：盘活存量/锁定高意向客户/发起客户活动','向上沟通：与领导同步情况，申请资源或调整目标','复盘机制：日报/周报跟踪，防止月底集中冲量'] },
      { q: '请描述一次你成功化解客户投诉或重大异议的经历（STAR法则）。', outline: ['S - 背景：投诉事件的来龙去脉（产品亏损/服务失误等）','T - 任务：你需要平息情绪、保留客户、维护声誉','A - 行动：倾听→承认→核实→给出解决方案','R - 结果：客户情绪平复、保留/挽回资产','反思：改进了哪些服务流程或沟通方式'] },
      { q: '银行客户经理在销售中有哪些合规红线？你如何看待"飞单"和销售误导问题？', outline: ['飞单定义：绕过银行体系私售第三方产品，严重违规','销售误导：夸大收益/隐瞒风险/不适当推销','合规要求：双录（录音录像）、风险匹配评估、产品白名单','内部举报机制：发现违规应及时上报','职业价值观：短期销售 vs 客户长期信任——选择后者'] },
    ]
  },

  insurance_act: {
    title: '保险 精算岗面试', avatar: '📐',
    ivName: '陈丽', ivTitle: '精算部 寿险精算师 · 中国人寿',
    ac:{skin:'#e8c090',hair:'#050200',suit:'#1a1a2a',tie:'',bg:'#080810',female:true},
    questions: [
      { q: '请简述寿险定价的基本原理，涉及哪些核心精算假设？', outline: ['定价三要素：死亡率、利率、费用率','生命表：中国人身险业经验生命表','净保费 = 保险金PV / 保费PV','附加费用与安全附加的作用','分红险/万能险定价与传统险的差异'] },
      { q: '什么是保险准备金？寿险公司为何必须计提准备金？', outline: ['未到期责任准备金：财险核心（保费/赔款）','寿险责任准备金：长期险逐年积累','计算方法：前瞻法（PV未来给付-PV未来保费）','监管要求：偿付能力充足率与准备金的关联','准备金折现率下行压力（低利率环境）'] },
      { q: '解释中国第二代偿付能力监管体系（偿二代/C-ROSS）的核心框架。', outline: ['三支柱：定量要求/定性监管/市场约束','综合偿付能力充足率 = 实际资本/最低资本','风险分类：保险风险/市场风险/信用风险/操作风险','核心/综合偿付能力的区别','与欧盟Solvency II的对比与借鉴'] },
      { q: '利率持续下行对寿险公司有何精算层面的影响？如何应对？', outline: ['再投资风险：到期资产再配置收益下降','利差损风险：定价利率高于投资收益率','准备金评估折现率下降→准备金增加','资本消耗加大','应对：产品结构调整（减少长期固定利率险）/资负匹配/分红险转型'] },
      { q: '什么是内含价值（EV）和新业务价值（NBV）？为何是保险公司估值核心指标？', outline: ['EV = 调整后净资产 + 有效业务价值（VIF）','NBV = 当期新业务的精算现值（扣除成本）','P/EV估值法：寿险核心估值指标','与P/E估值的差异（保险利润失真问题）','NBV增速与EV增速是分析师重点关注指标'] },
    ]
  },

  insurance_inv: {
    title: '保险 资管投资岗面试', avatar: '📈',
    ivName: '刘强', ivTitle: '投资部 债券投资经理 · 太平洋资管',
    ac:{skin:'#e0b870',hair:'#080400',suit:'#0f1e3a',tie:'#7a2a10',bg:'#050d18',female:false},
    questions: [
      { q: '保险资金运用有哪些特点和限制？与公募基金投资有何根本差异？', outline: ['资金来源特殊：保费构成长期稳定负债','监管约束：各类资产比例上限（银保监规定）','考核导向：绝对收益 vs 公募的相对收益','久期匹配：负债久期长，需匹配长久期资产','流动性管理：关注赔付现金流需求'] },
      { q: '什么是资产负债管理（ALM）？保险公司如何进行久期匹配？', outline: ['负债端分析：预期现金流/久期/凸性测算','资产端构建：选择与负债久期相近的债券','缺口分析：Dollar Duration Gap','利率风险对冲工具：IRS/国债期货','再平衡频率与交易成本的权衡'] },
      { q: '在当前低利率环境下，保险资管如何寻找优质资产？', outline: ['传统债券收益率下行，配置压力加大','非标资产：基础设施债权计划/不动产投资','权益资产：战略配置+战术仓位','海外资产配置机遇与外汇对冲成本','另类投资：私募股权/REITs'] },
      { q: '解释信用利差的构成，以及如何管理保险资管的信用风险敞口？', outline: ['利差构成：违约损失补偿+流动性溢价+税收','内部评级体系：不依赖外部评级的主动判断','集中度限制：单一发行人/行业/地区上限','信用下沉策略的风险收益权衡','永续债/次级债的资本工具处理'] },
      { q: '请谈谈你对当前债券市场的看法，以及对固收投资策略的建议。', outline: ['宏观判断：经济增长/通胀/货币政策方向','利率债配置逻辑：做哑铃型还是子弹型','信用债策略：高等级短久期vs挖掘价值','品种机会：可转债/ABS等','风险提示：城投债风险/房地产债务'] },
    ]
  },

  insurance_surveyor: {
    title: '保险 查勘员面试', avatar: '🔍',
    ivName: '张海', ivTitle: '理赔部 查勘定损主管 · 中国平安',
    ac:{skin:'#e0b880',hair:'#050200',suit:'#1a2a1a',tie:'#1a4a1a',bg:'#080e08',female:false},
    questions: [
      { q: '请做自我介绍，说明你为何适合保险查勘员岗位。', outline: ['学历背景：金融/法律/工程/汽修等相关专业','实习或相关工作经历（驾驶证/车辆知识加分）','对查勘员工作的理解：现场勘查/损失评估/风险识别','个人特质：细心严谨/沟通能力/抗压能力/户外适应性','职业规划：查勘员→定损师→理赔主管'] },
      { q: '请描述一次标准车险事故现场查勘的完整流程和核心注意事项。', outline: ['出发前：核实报案信息，准备查勘工具（相机/测量仪/记录表）','到场：核验当事人身份证/驾照/行驶证/保险单','现场勘察：拍摄全景→车辆损伤→道路痕迹→周边环境','事实认定：结合监控/证人/物证判断事故经过','填写《现场查勘记录》：数据准确，当事人签字确认'] },
      { q: '你在查勘中怀疑一起事故存在骗保嫌疑，你会如何处理？', outline: ['常见骗保特征：伤情与事故不符/修复痕迹/多次短期事故','查勘阶段：不动声色，详细取证（照片/视频/笔录）','内部上报：触发反欺诈专项调查流程，不得私下处理','调查手段：协调技术鉴定/调取第三方数据（交通/医疗）','结案处理：证据充分后拒赔，协助公安机关处理刑事案件'] },
      { q: '对于一起涉及房屋火灾的财产险理赔，你如何进行损失评估？', outline: ['损失分类：建筑结构损失 / 室内财产损失 / 间接损失','建筑损失：按重置成本或市场价值，扣除折旧','财产清单核查：与投保清单对照，逐一核实残值','专业协助：建议委托公估公司或工程评估机构','证据固定：现场影像+损失清单+修复报价单三角印证'] },
      { q: '请谈谈查勘报告的核心要素，以及如何撰写一份合规、严谨的查勘结论。', outline: ['核心要素：基本信息/事故经过/现场情况/损失核定/责任认定','语言要求：客观描述，避免主观判断词；数据精确到位','逻辑结构：事实→分析→结论，不跳跃推理','条款引用：结合保险合同明确承保/除外责任','合规审核：超限额案件须主管审签，留存完整影像档案'] },
    ]
  },

  // ===== 考研复试 =====
  postgrad_fin: {
    title: '考研复试 · 金融工程方向', avatar: '🔬',
    ivName: '赵教授', ivTitle: '金融工程系 博士生导师 · 某985高校',
    ac:{skin:'#dda870',hair:'#808080',suit:'#1a1a2a',tie:'#2a3a6a',bg:'#0a0a12',female:false,glasses:true},
    panel:[
      {name:'赵教授',title:'博士生导师',ac:{skin:'#dda870',hair:'#808080',suit:'#1a1a2a',tie:'#2a3a6a',bg:'#0a0a12',female:false,glasses:true}},
      {name:'李副教授',title:'导师组',ac:{skin:'#e8c090',hair:'#050200',suit:'#141e30',tie:'#0a3018',bg:'#060c14',female:false}},
      {name:'钱老师',title:'评委',ac:{skin:'#f0c890',hair:'#080808',suit:'#1a2a1a',tie:'',bg:'#080e08',female:true}},
    ],
    questions: [
      { q: '请用3分钟介绍你的本科学习经历、核心研究兴趣和报考动机。', outline: ['本科学校/专业/核心课程成绩','最有收获的学习经历（课程/竞赛/科研）','对金融工程这一领域的认识和兴趣来源','报考该方向/导师的具体原因（做过功课）','读研期间想研究的方向（1-2个方向）'] },
      { q: '请谈谈你对金融工程这一学科的理解，以及它与传统金融学的核心区别。', outline: ['金融工程定义：用工程方法解决金融问题','数学工具：随机过程/偏微分方程/数值方法','传统金融学偏定性，金融工程更注重定量建模','三大应用：衍生品定价/风险管理/量化投资','前沿趋势：机器学习与金融工程的融合'] },
      { q: '请深入阐述你本科阶段最感兴趣的一门专业课的核心内容。', outline: ['课程名称、使用教材（体现认真程度）','核心知识框架（3-4个核心概念）','个人对某个理论点的深度理解或拓展','在作业/实验/竞赛中的实际应用','与你计划研究方向的关联性'] },
      { q: '请解释随机过程在金融建模中的应用，重点阐述布朗运动和伊藤引理。', outline: ['标准布朗运动：定义与5个基本性质','几何布朗运动：股价建模 dS = μSdt + σSdW','伊藤引理：f(S,t)的随机微分','从GBM到Black-Scholes PDE的推导思路','局限性：厚尾分布、波动率聚集'] },
      { q: '你有没有读过某篇金融工程领域的经典论文？请简要介绍其核心贡献。', outline: ['论文名称/作者/发表期刊（体现学术积累）','研究的核心问题是什么','主要方法和模型框架','核心发现/结论','对后续研究的影响与局限性'] },
    ]
  },

  postgrad_fin2: {
    title: '考研复试 · 综合素质问答', avatar: '📖',
    ivName: '李老师', ivTitle: '研究生招生委员会 · 金融学院',
    ac:{skin:'#e8c090',hair:'#080808',suit:'#1a2a3a',tie:'',bg:'#080d14',female:true,glasses:true},
    panel:[
      {name:'李老师',title:'招委主席',ac:{skin:'#e8c090',hair:'#080808',suit:'#1a2a3a',tie:'',bg:'#080d14',female:true,glasses:true}},
      {name:'王教授',title:'学院副院长',ac:{skin:'#e0b870',hair:'#606060',suit:'#1e1e2a',tie:'#1a2a5a',bg:'#0c0c12',female:false}},
      {name:'孙老师',title:'评委',ac:{skin:'#f0d0a0',hair:'#050200',suit:'#141e2a',tie:'#0a3018',bg:'#060c12',female:false}},
    ],
    questions: [
      { q: '请用英文做一个简短的自我介绍（约1分钟）。', outline: ['My name is... I am a senior student majoring in...','Academic highlights: GPA / key courses / awards','Research/internship experience: one key example','Why I choose this program / research direction','My goal: to become...'] },
      { q: '请谈谈你在大学期间面临的最大挑战，以及你是如何克服的。', outline: ['具体挑战：学业压力/竞争失利/团队冲突/身体原因','你的心理状态变化（真实表达）','采取的具体行动（不能是泛泛而谈）','最终结果与转变','获得的成长或人生感悟'] },
      { q: '谈谈你对近期一个重大经济金融热点事件的看法（如人民币汇率/美联储降息/地产债务等）。', outline: ['热点事件简述：背景/发展现状','深层原因分析（至少2个维度）','对中国经济/金融市场的影响','你的个人判断与政策建议','表达理性客观，避免情绪化'] },
      { q: '你本科阶段参与过哪些科研项目或竞赛？能否详细介绍一项？', outline: ['项目/竞赛名称、时间、团队规模','你承担的具体工作（分工+方法）','遇到的核心技术或团队挑战','成果：获奖/论文/实际应用','与研究生阶段学习的衔接'] },
      { q: '如果读研期间研究方向与你的预期有较大差异，你会如何调整？', outline: ['首先：和导师深入沟通，理解背后的学术逻辑','其次：主动了解新方向，扩展知识边界','对比两个方向的学术价值和就业前景','保持开放和适应性：研究能力可迁移','底线：确保研究对自己未来有价值'] },
    ]
  },

  // ===== 考公结构化面试 =====
  civil_fin: {
    title: '金融监管类 国考结构化面试', avatar: '🏛️',
    ivName: '主考官', ivTitle: '面试考官组 · 国家金融监督管理总局',
    ac:{skin:'#e0b880',hair:'#101010',suit:'#0f1e35',tie:'#8a1810',bg:'#050e18',female:false},
    panel:[
      {name:'王主任',title:'主考官',ac:{skin:'#e0b880',hair:'#101010',suit:'#0f1e35',tie:'#8a1810',bg:'#050e18',female:false}},
      {name:'李处长',title:'副考官',ac:{skin:'#e8c090',hair:'#060400',suit:'#1a2a40',tie:'#0a4020',bg:'#060d18',female:false}},
      {name:'张副主任',title:'评委',ac:{skin:'#f0d0a0',hair:'#050200',suit:'#1e1e30',tie:'',bg:'#0c0c14',female:true}},
    ],
    questions: [
      { q: '【自我认知题】请做自我介绍，并说明你为何选择报考金融监管部门。', outline: ['学习背景与岗位专业匹配','对监管工作的理解：维护金融稳定，服务公众利益','1-2个具体的报考动机事件（非空洞表达）','个人价值观与公职人员要求的契合','职业规划：服务基层→专业精进'] },
      { q: '【情景模拟题】你刚入职，领导交给你一项超出你专业范围的紧急任务，你会怎么做？', outline: ['第一步：立刻接受，展示积极态度','第二步：评估自己能力边界，主动向领导说明情况','第三步：寻求资源——请教同事/查文件/联系专家','第四步：分阶段汇报进展，保持信息透明','反思：事后总结学习，提升自己的能力储备'] },
      { q: '【综合分析题】数字人民币正在加速推进，请从金融监管角度谈谈你的看法。', outline: ['背景：数字人民币的政策目标（法币数字化/跨境结算）','对金融体系影响：商业银行存款分流/货币政策传导','监管挑战：数据安全与隐私保护/反洗钱/系统风险','与私人数字货币的边界划定','政策建议：分阶段推进/完善法律框架/加强国际协调'] },
      { q: '【人际关系题】你与同事共同完成一份重要报告，提交前你发现同事的分析有明显错误，但同事坚持不改，你怎么办？', outline: ['先与同事沟通：摆出具体数据/逻辑，不是个人攻击','换位思考：了解对方坚持的具体原因','升级路径：如无法达成一致，且影响重大，需上报领导','原则底线：不因人际关系妥协工作质量和公信力','事后：建立协作规范，避免同类问题再发生'] },
      { q: '【时政分析题】如何看待当前中小银行的风险问题？监管部门应采取哪些举措？', outline: ['问题成因：地方经济下行/不良率上升/股权结构复杂','典型案例：村镇银行/部分农商行','系统性风险评估：影响范围与传染性','处置工具：兼并重组/市场化退出/存款保险','监管建议：早期预警机制/穿透式监管/信息披露常态化'] },
    ]
  },

  civil_general: {
    title: '通用结构化面试', avatar: '📋',
    ivName: '考官', ivTitle: '结构化面试考官组',
    ac:{skin:'#e8c090',hair:'#060400',suit:'#1a1a30',tie:'#6a1818',bg:'#080814',female:false},
    panel:[
      {name:'陈考官',title:'主考官',ac:{skin:'#e0b880',hair:'#080400',suit:'#1a1a30',tie:'#6a1818',bg:'#080814',female:false}},
      {name:'吴考官',title:'副考官',ac:{skin:'#e8c090',hair:'#101010',suit:'#0f1e28',tie:'#0a3018',bg:'#050d12',female:false}},
      {name:'赵考官',title:'评委',ac:{skin:'#f0d0a0',hair:'#060400',suit:'#1e1a28',tie:'',bg:'#0c0a12',female:true}},
    ],
    questions:[
      { q: '【自我认知】请谈谈你选择报考这一岗位的原因，以及你认为自己最大的优势和不足分别是什么。', outline: ['报考原因：岗位吸引力（专业匹配/价值认同/稳定发展）','最大优势：1个具体特质+真实案例支撑','不足：真实且不影响岗位核心能力','改进措施：已在做的具体行动','对未来的信心表达'] },
      { q: '【计划组织题】你被安排独立负责组织一次大型部门培训活动（100人），请谈谈你的筹备思路。', outline: ['第一步：明确目标与需求调研（培训主题/受众/预算）','第二步：制定方案——时间/地点/讲师/内容','第三步：任务分工——组建小组/明确职责','第四步：风险预案——设备故障/人员缺席','第五步：事后评估——收集反馈，形成总结报告'] },
      { q: '【应急处置题】你在上班途中目击一起交通事故，有人员受伤，而你还有重要会议要参加，你怎么做？', outline: ['第一反应：判断伤情，立即拨打120和110','救人为先：不因会议而放弃救助责任','同步处理：立即联系单位/会议主持人说明情况','配合处置：提供证词/协助警方直到救援到达','事后：汇报单位，如实说明情况'] },
      { q: '【团队协作题】进入新单位后，你发现自己与老员工的工作方式存在较大差异，你如何处理？', outline: ['先观察：理解老员工工作方式背后的合理逻辑','主动沟通：以请教的心态交流，不急于改变','找到共同点：新旧方式各自优势','渐进改变：在赢得信任后，提出优化建议','底线：服从正确的规范，坚守原则'] },
      { q: '【廉洁自律题】你的朋友托你帮忙办理一件与你工作职责相关的事，你会怎么做？', outline: ['明确边界：首先判断是否属于正常业务流程','合规路径：引导朋友通过正规渠道申请','拒绝走捷径：即使是朋友，不利用职权谋私','解释说明：让朋友理解自己的职责和廉洁要求','事后记录：如有特殊情况，及时上报领导'] },
    ]
  },

  // ===== 在校生实习 & 创新班 =====
  intern_y1: {
    title: '大一：社团 / 学生组织面试', avatar: '🌱',
    ivName: '林学长', ivTitle: '学生会主席 · 某财经大学金融学院',
    ac:{skin:'#f0c890',hair:'#050200',suit:'#1a3a5a',tie:'#0a2a6a',bg:'#080d18',female:false},
    questions: [
      { q: '请做自我介绍，说明你为什么想加入我们社团/学生组织。', outline: ['姓名+学院+专业（简洁）','高中阶段最能体现你特质的1件事','你对这个社团具体哪些工作感兴趣（做过功课）','你能贡献的具体技能或精力','结尾：加入后的短期目标'] },
      { q: '你选择金融专业的原因是什么？大学四年你有怎样的规划？', outline: ['选择金融的真实动机（避免空洞的"热爱"）','大一：打基础——核心课程 / 考证规划（CFA/CPA/基金从业）','大二：试水——寻找第一份实习，明确方向','大三：深耕——竞争性暑期实习','大四：冲刺——求职/保研/出国三条路怎么选'] },
      { q: '描述一次你在高中或进入大学后参与团队合作完成任务的经历。', outline: ['背景：任务是什么，团队多大','你承担的角色和具体分工','遇到的最大障碍是什么','你如何推动团队解决问题','结果与你的收获'] },
      { q: '如果社团任务与期末复习时间冲突，你会如何处理？', outline: ['不回避矛盾，承认真实情况','时间管理方法：提前规划、拆分任务','向负责人说明情况，主动找人协作而非单独扛','表达学业优先的原则底线','表明责任心：绝不临阵脱逃'] },
      { q: '你希望在这个平台上学到什么，一年后你希望自己有哪些成长？', outline: ['具体技能：活动策划/行研写作/路演组织等','软实力：跨部门沟通/领导力/时间管理','希望拓展的人脉或资源','1年后可以量化的成长目标（如独立负责一次活动）','与长期职业目标的连接'] },
    ]
  },

  intern_y2: {
    title: '大二：金融机构入门实习面试', avatar: '📋',
    ivName: '王经理', ivTitle: 'HR实习生负责人 · 某股份制商业银行',
    ac:{skin:'#e8c090',hair:'#080400',suit:'#1a2a40',tie:'#0a3020',bg:'#070d18',female:false},
    questions: [
      { q: '请做自我介绍，重点说明你大一以来与金融相关的学习或实践经历。', outline: ['学院/专业/年级（快速定位）','大一课程亮点：成绩/核心课/竞赛','社团/学生组织担任角色与收获','已掌握的工具：Excel/Python/Wind/Bloomberg','对本次实习岗位的了解和期待'] },
      { q: '你对我们机构的主要业务了解多少？为什么选择我们而不是其他机构？', outline: ['结构介绍：主要业务板块（体现做过调研）','近期值得关注的新闻或动态（说明有主动关注）','与其他同类机构的对比——你为什么更倾向我们','实习岗位与你个人方向的匹配点','长期来看，这段经历对你职业路径的意义'] },
      { q: '请介绍你最熟练的一个数据处理或分析工具，并举例说明你如何用它完成过一项任务。', outline: ['工具名称及熟练程度（如Excel：数据透视表/VBA/Power Query）','具体任务背景：课程作业/竞赛/项目','处理过程：数据来源 → 清洗 → 分析 → 结论','遇到的技术难点与解决方法','输出成果：报告/图表/模型'] },
      { q: '描述一次你独立完成一项有挑战性任务的经历（可以是学习、课题或活动）。', outline: ['任务描述：是什么，难在哪里','为什么是你独立完成，背景情况','你的分析和行动步骤（越具体越好）','遇到卡点时如何自我调节和突破','结果与反思：如果重来你会怎么改进'] },
      { q: '实习期间如果发现自己分配到的工作很基础、很琐碎，你会怎么看待和应对？', outline: ['先接受：所有机构的实习都有基础工作，这是信任的起点','主动做好：高质量完成简单任务是争取更多机会的基础','创造价值：在完成任务过程中发现可优化的点，向主管提出','主动学习：利用碎片时间观察和请教，不要只埋头做事','表达成长心态：实习目的是学习，不是只要好看的标签'] },
    ]
  },

  intern_y3: {
    title: '大三：暑期竞争性实习面试（投行 / 基金）', avatar: '🚀',
    ivName: '张分析师', ivTitle: '投资银行部 分析师 · 中金公司',
    ac:{skin:'#e8c090',hair:'#050200',suit:'#0f1e4a',tie:'#c0392b',bg:'#050c20',female:false},
    questions: [
      { q: '请用2分钟 Walk me through your resume，重点突出与投行/基金岗位最相关的经历。', outline: ['第一段：学校/专业/GPA（10秒，不废话）','第二段：最重量级实习——职责+量化成果（30秒）','第三段：相关项目/竞赛——方法+结论（20秒）','第四段：技能：建模/编程/研究工具','结尾：为什么现在想进投行，职业方向'] },
      { q: '为什么选择投资银行/基金行业？你对这份工作的日常有哪些了解？', outline: ['动机要具体：不能只说"感兴趣"，要有触发事件','你对IB/买方工作内容的真实认知（IM撰写/路演/建模/研究报告）','你的背景如何支持这一选择（课程/项目/实习/竞赛）','对高强度工作节奏的心理准备','长期目标：2-3年后你希望在哪个方向深耕'] },
      { q: '请解释DCF估值的核心逻辑，以及它在实际应用中最容易出错的地方。', outline: ['核心公式：企业价值 = 未来FCF的折现之和 + 终值','三大关键假设：收入增长率/利润率/WACC','终值占比往往超过60%，对结果影响最大','常见错误：循环引用/Beta选取/永续增长率过高','对比法：为何配合可比公司/并购交易估值印证'] },
      { q: '请选一个你近期研究过的行业或公司，讲一个简短的投资观点（Bull Case 或 Bear Case）。', outline: ['行业/公司选择理由（真实研究过，有数据支撑）','核心逻辑：1-2个主要驱动因素','关键假设与量化指标（收入增速/估值倍数/市占率）','最大风险点：如果你错了，会错在哪里','结论：买入/持有/卖出，目标价或相对估值'] },
      { q: '描述一次你在极度压力或截止日期下完成高质量输出的经历。', outline: ['背景：任务是什么，截止时间有多紧','压力来源：任务量/技术难点/团队问题','你的应对策略：优先级拆解/寻求帮助/专注执行','结果：最终交付了什么，质量如何','反思：这段经历让你对高压工作有何新认知'] },
    ]
  },

  micro_finance: {
    title: '小微金融创新班面试', avatar: '💡',
    ivName: '李教授', ivTitle: '小微金融研究中心 主任 · 某财经大学',
    ac:{skin:'#dda870',hair:'#606060',suit:'#1a1a2a',tie:'#2a3a6a',bg:'#0a0a12',female:false,glasses:true},
    panel:[
      {name:'李教授',title:'中心主任',ac:{skin:'#dda870',hair:'#606060',suit:'#1a1a2a',tie:'#2a3a6a',bg:'#0a0a12',female:false,glasses:true}},
      {name:'张副教授',title:'导师组',ac:{skin:'#e8c090',hair:'#050200',suit:'#141e30',tie:'#0a3018',bg:'#060c14',female:false}},
      {name:'王老师',title:'业界导师',ac:{skin:'#f0c890',hair:'#080808',suit:'#1a2a1a',tie:'',bg:'#080e08',female:true}},
    ],
    questions: [
      { q: '请做自我介绍，说明你对小微金融或普惠金融的认识和报名动机。', outline: ['学院/专业/年级','你了解到小微金融的契机（课程/新闻/身边案例）','你对小微企业融资问题的初步理解','你希望在创新班获得的具体能力或资源','你能为团队贡献的独特优势'] },
      { q: '你认为小微企业融资难的核心原因是什么？这一问题能彻底解决吗？', outline: ['信息不对称：缺乏合格抵押物/财务报表不规范/信用记录空白','成本结构：小额贷款的风控/运营成本高于大额贷款','风险定价：银行难以对小微企业进行精准信用评估','结构性矛盾：商业银行的激励机制与普惠金融目标的冲突','能否解决：技术降本可缓解，但监管/激励/文化因素短期难变'] },
      { q: '数字技术如何改善小微企业的融资可及性？请举1-2个你了解的案例。', outline: ['替代数据：电商流水/税务数据/水电缴费→信用画像','AI风控：机器学习模型降低人工审核成本','案例：网商银行"310贷款"（3分钟申请/1秒放款/0人工干预）','案例：微众银行微业贷 / 某农村金融科技平台','局限性：数字鸿沟/数据隐私/算法歧视等新风险'] },
      { q: '如果让你设计一个面向农村小微创业者的金融产品，你会考虑哪些核心要素？', outline: ['需求调研：目标群体的真实融资场景和痛点','产品设计：金额/期限/还款方式（灵活还是固定）','风控方案：如何在无传统征信的情况下评估风险','可持续性：定价是否能覆盖风险和运营成本','配套措施：金融教育/保险/政策补贴的协同'] },
      { q: '创新班将进行团队项目研究，你希望研究哪个方向？你的研究思路是什么？', outline: ['研究问题：提出一个具体、可回答的问题（不能太宽泛）','研究意义：这个问题对行业/政策的价值','数据方案：用什么数据？如何获取？','方法论：定量分析/田野调查/案例研究/政策分析','预期产出：论文/报告/竞赛作品/政策建议'] },
    ]
  },

  // ===== 研究生英语面试 =====
  postgrad_eng: {
    title: 'Graduate English Interview', avatar: '🌍',
    ivName: 'Prof. Anderson', ivTitle: 'Graduate Admissions · International Program',
    defaultLang: 'en-US',
    ac:{skin:'#d4a878',hair:'#4a2810',suit:'#1e2a4a',tie:'#6a3010',bg:'#0a0c18',female:false},
    questions: [
      { q: 'Please introduce yourself — your academic background, key achievements, and research interests.', outline: ['Name, university, major & GPA (15 sec)','Key courses relevant to this program','Research/project experience: one strong example','Research interests: 1–2 specific topics','Why you chose this program / faculty fit'] },
      { q: 'Why do you want to pursue graduate study in this program? What specific research goals do you have?', outline: ['Academic motivation: specific question you want to answer','Research fit: mention faculty name or lab group','Your background: how it prepared you','Career goal: academia, industry research, or policy','What you hope to achieve in 2–3 years'] },
      { q: 'Describe your most important research project or thesis. What methods did you use and what did you find?', outline: ['Topic & context: dataset, time period, research question','Your role: sole researcher vs team contribution','Methodology: models, statistical tools, software','Key finding: one quantitative or qualitative result','Limitations & future directions: intellectual honesty'] },
      { q: 'How do you handle disagreement or criticism of your work from supervisors or peers?', outline: ['Acknowledge: genuine openness to feedback','Distinguish: valid criticism vs misunderstanding','Respond constructively: ask clarifying questions','Example: a time you changed your approach based on feedback','Principle: criticism is essential for improving research quality'] },
      { q: 'Where do you see yourself in five to ten years after completing your graduate degree?', outline: ['Short-term: complete degree, aim to publish 1–2 papers','Skills to master: quantitative methods, programming, writing','Option A: academic path — postdoc → faculty position','Option B: research in finance, fintech, policy or consulting','Flexibility: openness to opportunities; connect back to program strengths'] },
    ]
  },
};

const FILLER_WORDS_ZH = ['嗯','啊','那个','就是','然后','其实','对吧','所以说','这个','怎么说'];
const FILLER_WORDS_EN = ['um','uh','like','you know','basically','actually','so','right'];
const CALM_TIPS = [
  '🌬️ 试试4-7-8呼吸法：吸气4秒，屏住7秒，呼气8秒。',
  '🗂️ 用"首先、其次、最后"给回答建骨架，让听众跟上你的思路。',
  '⏸️ 不确定时，大胆停顿1-2秒思考，沉默比说错更专业。',
  '👁️ 想象面试官是你最好的朋友，只是换了一套西装。',
  '📝 如果思路乱了，在脑中快速回忆提纲，先说核心结论。',
  '💪 紧张是正常的，它说明你重视这次机会。微笑，深呼吸！',
  '🎯 说不完整没关系，说完一个完整结构比说很多但散乱更好。',
];
const AUDIENCE_REACTIONS = {
  positive: [
    { emoji: '😊', comment: '讲得清楚！' }, { emoji: '👍', comment: '逻辑很好' },
    { emoji: '🤩', comment: '专业！' }, { emoji: '📝', comment: '在记笔记' },
    { emoji: '😮', comment: '涨知识了' }, { emoji: '💯', comment: '有条理！' },
  ],
  neutral: [
    { emoji: '🤔', comment: '在思考...' }, { emoji: '😐', comment: '继续说' },
    { emoji: '👂', comment: '在听' }, { emoji: '🧐', comment: '等等...' },
  ],
  negative: [
    { emoji: '😕', comment: '有点快了' }, { emoji: '😴', comment: '打个哈欠' },
    { emoji: '🤷', comment: '没跟上' },
  ]
};
const AUDIENCE_EMOJIS = ['👩‍💼','👨‍💻','👩‍🎓','👴','👩‍🏫','🧑‍💼','👨‍🎓','👩‍⚕️'];

// ============================================================
// STATE
// ============================================================
let state = {
  mode: null, lang: 'zh-CN',
  currentQ: 0, totalQ: 5,
  isRecording: false,
  transcript: '', interimTranscript: '',
  wordCount: 0, startTime: null,
  fillerCounts: {}, fillerTotal: 0,
  timerInterval: null, elapsedSec: 0,
  wpmHistory: [], moodScore: 50,
  audienceMembers: [],
  recognition: null,
};

// ============================================================
// SCREEN NAVIGATION
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function goHome() { stopTTS(); showScreen('intro'); resetState(); }
function showModal() { document.getElementById('exitModal').classList.add('open'); }
function closeModal() { document.getElementById('exitModal').classList.remove('open'); }
function confirmExit() { closeModal(); stopRecording(); goHome(); }

// ============================================================
// MODE SELECTION
// ============================================================
function selectMode(el) {
  document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.mode = el.dataset.mode;
  const m = MODES[state.mode];
  if (m && m.defaultLang) {
    state.lang = m.defaultLang;
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.toggle('active', b.textContent.trim() === (m.defaultLang === 'en-US' ? 'English' : '标准普通话'));
    });
  }
  const btn = document.getElementById('startBtn');
  btn.disabled = false;
  btn.textContent = '开始面试 →';
}
function setLang(lang, el) {
  state.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}
function switchCat(cat, el) {
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.cat-group').forEach(g => g.classList.add('hidden'));
  document.getElementById('cat-' + cat).classList.remove('hidden');
  document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
  state.mode = null;
  const btn = document.getElementById('startBtn');
  btn.disabled = true;
  btn.textContent = '请先选择面试模式';
}

// ============================================================
// TEXT-TO-SPEECH (Desktop)
// ============================================================
function getVoices(){
  return new Promise(resolve=>{
    if(!window.speechSynthesis){resolve([]);return;}
    const v=window.speechSynthesis.getVoices();
    if(v&&v.length){resolve(v);return;}
    window.speechSynthesis.addEventListener('voiceschanged',()=>resolve(window.speechSynthesis.getVoices()),{once:true});
    setTimeout(()=>resolve(window.speechSynthesis.getVoices()||[]),1500);
  });
}
async function speakQuestion(text){
  if(!window.speechSynthesis||!text)return;
  window.speechSynthesis.cancel();
  await new Promise(r=>setTimeout(r,80));
  const utt=new SpeechSynthesisUtterance(text);
  utt.lang=state.lang; utt.rate=0.88; utt.pitch=1.0; utt.volume=1.0;
  const voices=await getVoices();
  if(state.lang==='zh-CN'){
    const v=voices.find(v=>v.lang==='zh-CN'||v.lang==='zh_CN')||voices.find(v=>v.lang.startsWith('zh')&&!v.lang.startsWith('zh-HK')&&!v.lang.startsWith('zh-TW'));
    if(v)utt.voice=v;
  } else {
    const v=voices.find(v=>v.lang.startsWith('en'));
    if(v)utt.voice=v;
  }
  utt.onstart=()=>{const b=document.getElementById('ttsBtn');if(b){b.textContent='⏹ 停止朗读';b.classList.add('speaking-btn');}};
  utt.onend=utt.onerror=()=>{const b=document.getElementById('ttsBtn');if(b){b.textContent='🔊 朗读题目';b.classList.remove('speaking-btn');}};
  window.speechSynthesis.speak(utt);
}
function stopTTS(){
  if(window.speechSynthesis)window.speechSynthesis.cancel();
  const b=document.getElementById('ttsBtn');
  if(b){b.textContent='🔊 朗读题目';b.classList.remove('speaking-btn');}
}
function toggleTTS(){
  if(window.speechSynthesis&&window.speechSynthesis.speaking)stopTTS();
  else speakQuestion(document.getElementById('questionText').textContent);
}

// ============================================================
// HUMAN FACE SVG + JUDGE PANEL
// ============================================================
let _fid=0;
function makeFace(o){
  const u=++_fid;
  const {skin='#e8b890',hair='#0a0a00',suit='#1a2a4a',tie='#c0392b',bg='#0d1828',female=false,glasses=false}=o||{};
  const sh=skin>='#eeeeee'?'#d0a060':skin>='#e8c0a0'?'#c09060':skin>='#d8a070'?'#a07040':'#7a4020';
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="bg${u}" cx="35%" cy="25%"><stop offset="0%" stop-color="${suit}" stop-opacity=".35"/><stop offset="100%" stop-color="${bg}"/></radialGradient><radialGradient id="sk${u}" cx="40%" cy="30%"><stop offset="0%" stop-color="#fff5eb" stop-opacity=".3"/><stop offset="100%" stop-color="${skin}"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#bg${u})"/><ellipse cx="50" cy="96" rx="40" ry="25" fill="${suit}"/><path d="M44 66 L50 74 L56 66 L54 96 L46 96Z" fill="#f0f0ee" opacity=".9"/>${!female?`<rect x="48" y="67" width="4" height="11" rx="1.5" fill="${tie}" opacity=".95"/>`:''}<rect x="43" y="55" width="14" height="14" rx="5" fill="url(#sk${u})"/><ellipse cx="50" cy="40" rx="21" ry="23" fill="url(#sk${u})"/><ellipse cx="50" cy="58" rx="12" ry="5" fill="${sh}" opacity=".2"/>${female?`<path d="M29 37 Q30 15 50 14 Q70 15 71 37 Q69 22 50 20 Q31 22 29 37Z" fill="${hair}"/><ellipse cx="29" cy="44" rx="5" ry="11" fill="${hair}" opacity=".9"/><ellipse cx="71" cy="44" rx="5" ry="11" fill="${hair}" opacity=".9"/>`:`<path d="M30 37 Q30 16 50 14 Q70 16 70 37 Q68 22 50 20 Q32 22 30 37Z" fill="${hair}"/>`}<ellipse cx="29" cy="41" rx="3.5" ry="5" fill="url(#sk${u})"/><ellipse cx="71" cy="41" rx="3.5" ry="5" fill="url(#sk${u})"/><path d="M37 33 Q42 30 47 32" stroke="${hair}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/><path d="M53 32 Q58 30 63 33" stroke="${hair}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="42" cy="38" rx="3.5" ry="3" fill="#050200"/><ellipse cx="58" cy="38" rx="3.5" ry="3" fill="#050200"/><circle cx="43.2" cy="37" r="1" fill="white" opacity=".8"/><circle cx="59.2" cy="37" r="1" fill="white" opacity=".8"/>${glasses?`<path d="M36 37 Q36 33 42 33 Q48 33 48 37 Q48 42 42 42 Q36 42 36 37Z" stroke="#a0a0a0" stroke-width="1.5" fill="none" opacity=".7"/><path d="M52 37 Q52 33 58 33 Q64 33 64 37 Q64 42 58 42 Q52 42 52 37Z" stroke="#a0a0a0" stroke-width="1.5" fill="none" opacity=".7"/><line x1="48" y1="37" x2="52" y2="37" stroke="#a0a0a0" stroke-width="1.3" opacity=".7"/>`:''}<path d="M49 43 Q47 48 50 49 Q53 48 51 43" stroke="${sh}" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M44 53 Q50 57 56 53" stroke="#b06040" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
}
function buildJudgeRow_d(panel){
  const row=document.getElementById('judgeRow');
  if(!row)return;
  row.innerHTML=panel.map((j,i)=>`<div class="judge-card${i===0?' active':''}" data-ji="${i}"><div class="judge-face-wrap"><div class="judge-face">${makeFace(j.ac)}</div><div class="jwave"></div></div><div class="judge-lbl">${j.name}</div></div>`).join('');
}

// ============================================================
// START INTERVIEW
// ============================================================
function startInterview() {
  if (!state.mode) return;
  const m = MODES[state.mode];
  state.currentQ = 0;
  state.totalQ = m.questions.length;
  state.transcript = ''; state.interimTranscript = '';
  state.wordCount = 0; state.elapsedSec = 0;
  state.fillerCounts = {}; state.fillerTotal = 0;
  state.wpmHistory = []; state.moodScore = 50;

  document.getElementById('headerTitle').textContent = m.title;
  if (m.panel) {
    document.getElementById('ivPanelRow').style.display = 'block';
    document.getElementById('ivSingleAv').style.display = 'none';
    buildJudgeRow_d(m.panel);
    document.getElementById('ivName').textContent = m.panel[0].name;
    document.getElementById('ivTitle').textContent = m.panel[0].title || '考官';
  } else {
    document.getElementById('ivPanelRow').style.display = 'none';
    document.getElementById('ivSingleAv').style.display = 'block';
    document.getElementById('ivAvatarHuman').innerHTML = makeFace(m.ac || {});
    document.getElementById('ivName').textContent = m.ivName;
    document.getElementById('ivTitle').textContent = m.ivTitle;
  }

  buildAudience();
  loadQuestion();
  startTimer();
  showScreen('interview');
}
function resetState() {
  stopRecording(); stopTimer();
  state.transcript = ''; state.interimTranscript = '';
  state.wordCount = 0; state.fillerCounts = {}; state.fillerTotal = 0;
  state.wpmHistory = []; state.moodScore = 50;
}

// ============================================================
// QUESTION & OUTLINE
// ============================================================
function loadQuestion() {
  const m = MODES[state.mode];
  const q = m.questions[state.currentQ];
  document.getElementById('questionText').textContent = q.q;
  document.getElementById('qCounter').textContent = `问题 ${state.currentQ+1} / ${state.totalQ}`;
  buildOutline(q.outline);
  updateTranscriptUI();
  if (m.panel) {
    const idx = state.currentQ % m.panel.length;
    document.querySelectorAll('.judge-card').forEach((c, i) => c.classList.toggle('active', i === idx));
    const j = m.panel[idx];
    document.getElementById('ivName').textContent = j.name;
    document.getElementById('ivTitle').textContent = j.title || '考官';
  }
  stopTTS();
  setTimeout(() => speakQuestion(q.q), 400);
}
function nextQuestion() {
  const m = MODES[state.mode];
  state.currentQ = (state.currentQ + 1) % m.questions.length;
  loadQuestion();
}
function buildOutline(items) {
  const list = document.getElementById('outlineList');
  list.innerHTML = items.map((item, i) => `
    <div class="outline-item" onclick="toggleOutlineItem(this)">
      <span class="outline-num">${i+1}</span>
      <span class="outline-text">${item}</span>
    </div>`).join('');
}
function toggleOutlineItem(el) { el.classList.toggle('done'); }
function showHint() {
  const tip = CALM_TIPS[Math.floor(Math.random()*CALM_TIPS.length)];
  document.getElementById('tipBox').innerHTML = tip;
}

// ============================================================
// TIMER
// ============================================================
function startTimer() {
  stopTimer();
  state.startTime = Date.now();
  state.timerInterval = setInterval(() => {
    state.elapsedSec = Math.floor((Date.now() - state.startTime) / 1000);
    const m = String(Math.floor(state.elapsedSec/60)).padStart(2,'0');
    const s = String(state.elapsedSec%60).padStart(2,'0');
    document.getElementById('timerDisplay').textContent = `${m}:${s}`;
  }, 500);
}
function stopTimer() {
  if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
}

// ============================================================
// SPEECH RECOGNITION
// ============================================================
function initRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    alert('您的浏览器不支持语音识别，请使用 Chrome 或 Edge。');
    return null;
  }
  const r = new SR();
  r.continuous = true; r.interimResults = true; r.lang = state.lang;
  r.onresult = handleResult;
  r.onend = () => { if (state.isRecording) r.start(); };
  r.onerror = (e) => { if (e.error !== 'no-speech') console.warn('SR error:', e.error); };
  return r;
}
function handleResult(event) {
  let final = '', interim = '';
  for (let i = event.resultIndex; i < event.results.length; i++) {
    const t = event.results[i][0].transcript;
    if (event.results[i].isFinal) final += t;
    else interim += t;
  }
  if (final) {
    state.transcript += final;
    countFillers(final);
    updateMetrics();
    triggerAudienceReaction();
  }
  state.interimTranscript = interim;
  updateTranscriptUI();
}
function toggleRecording() {
  if (state.isRecording) stopRecording();
  else startRecording();
}
function startRecording() {
  state.recognition = initRecognition();
  if (!state.recognition) return;
  state.recognition.start();
  state.isRecording = true;
  document.getElementById('micBtn').classList.add('recording');
  document.getElementById('micBtn').textContent = '⏹';
  document.getElementById('recDot').classList.add('active');
  document.getElementById('recLabel').textContent = '正在录音...';
}
function stopRecording() {
  if (state.recognition) { state.recognition.stop(); state.recognition = null; }
  state.isRecording = false;
  const btn = document.getElementById('micBtn');
  if (btn) { btn.classList.remove('recording'); btn.textContent = '🎤'; }
  const dot = document.getElementById('recDot');
  if (dot) dot.classList.remove('active');
  const lbl = document.getElementById('recLabel');
  if (lbl) lbl.textContent = '实时转录';
}
function clearTranscript() {
  state.transcript = ''; state.interimTranscript = '';
  state.wordCount = 0; state.fillerCounts = {}; state.fillerTotal = 0;
  state.wpmHistory = [];
  updateTranscriptUI(); updateMetrics();
  document.getElementById('fillerList').textContent = '';
}

// ============================================================
// TRANSCRIPT UI
// ============================================================
function updateTranscriptUI() {
  const el = document.getElementById('transcriptText');
  const fillers = state.lang === 'zh-CN' ? FILLER_WORDS_ZH : FILLER_WORDS_EN;
  let html = '';
  if (!state.transcript && !state.interimTranscript) {
    html = '<span class="placeholder-hint">点击麦克风按钮开始发言，你的语音将实时转为文字...</span>';
  } else {
    let text = state.transcript;
    fillers.forEach(w => {
      const re = new RegExp(w, 'g');
      text = text.replace(re, `<span class="filler-word">${w}</span>`);
    });
    html = text;
    if (state.interimTranscript) html += `<span class="interim"> ${state.interimTranscript}</span>`;
  }
  el.innerHTML = html;
  el.scrollTop = el.scrollHeight;
}

// ============================================================
// METRICS
// ============================================================
function countWords(text) {
  if (state.lang === 'zh-CN') return text.replace(/\s/g,'').length;
  return text.trim().split(/\s+/).filter(Boolean).length;
}
function countFillers(text) {
  const fillers = state.lang === 'zh-CN' ? FILLER_WORDS_ZH : FILLER_WORDS_EN;
  fillers.forEach(w => {
    const count = (text.match(new RegExp(w, 'g')) || []).length;
    if (count > 0) {
      state.fillerCounts[w] = (state.fillerCounts[w] || 0) + count;
      state.fillerTotal += count;
    }
  });
  document.getElementById('fillerCount').innerHTML = `${state.fillerTotal} <span class="stat-unit">次</span>`;
  const top = Object.entries(state.fillerCounts).sort((a,b)=>b[1]-a[1]).slice(0,3)
    .map(([w,c]) => `"${w}"×${c}`).join('  ');
  document.getElementById('fillerList').textContent = top;
}
function updateMetrics() {
  const words = countWords(state.transcript);
  state.wordCount = words;
  const mins = state.elapsedSec / 60 || 0.01;
  const wpm = Math.round(words / mins);
  state.wpmHistory.push(wpm);
  const avgWpm = Math.round(state.wpmHistory.reduce((a,b)=>a+b,0)/state.wpmHistory.length);

  const wpmEl = document.getElementById('wpmValue');
  let cls = 'wpm-ok', pct = Math.min((avgWpm/200)*100,100);
  if (avgWpm < 80 || avgWpm > 220) cls = 'wpm-bad';
  else if (avgWpm >= 120 && avgWpm <= 180) cls = 'wpm-good';
  wpmEl.innerHTML = `<span class="${cls}">${avgWpm}</span><span class="stat-unit">词/分</span>`;
  document.getElementById('wpmBar').style.width = pct + '%';
  document.getElementById('wpmBar').style.background = cls === 'wpm-good' ? 'var(--green)' : cls === 'wpm-bad' ? 'var(--red)' : 'var(--gold)';
  const tip = avgWpm < 80 ? '语速偏慢，注意保持节奏' : avgWpm > 200 ? '⚠️ 语速过快，记得放慢！' : '✓ 语速良好';
  document.getElementById('wpmTip').textContent = tip;

  // Fluency score
  const fillerPenalty = Math.min(state.fillerTotal * 5, 40);
  const speedPenalty = (avgWpm < 60 || avgWpm > 230) ? 20 : (avgWpm < 100 || avgWpm > 200) ? 10 : 0;
  const lengthBonus = Math.min(words / 2, 20);
  const score = Math.max(0, Math.min(100, 60 + lengthBonus - fillerPenalty - speedPenalty));
  const offset = 188 - (188 * score / 100);
  document.getElementById('nervFill').style.strokeDashoffset = offset;
  document.getElementById('nervFill').style.stroke = score > 70 ? 'var(--green)' : score > 40 ? 'var(--gold)' : 'var(--red)';
  document.getElementById('nervValue').textContent = Math.round(score);
  const statusMap = [[80,'发挥出色！'],[60,'表现良好'],[40,'有些紧张'],[0,'需要练习']];
  document.getElementById('nervStatus').textContent = statusMap.find(([t]) => score >= t)[1];

  // Mood update
  state.moodScore = Math.min(100, Math.max(10, 50 + (score - 50) * 0.5));
  document.getElementById('moodFill').style.width = state.moodScore + '%';
}

// ============================================================
// AUDIENCE
// ============================================================
function buildAudience() {
  const grid = document.getElementById('audienceGrid');
  state.audienceMembers = AUDIENCE_EMOJIS.map((em, i) => ({ emoji: em, mood: 'neutral', idx: i }));
  grid.innerHTML = state.audienceMembers.map((m, i) =>
    `<div class="audience-member" id="aud${i}" title="${m.emoji}">
      ${m.emoji}
      <div class="audience-bubble">...</div>
    </div>`).join('');
}
function triggerAudienceReaction() {
  const score = parseInt(document.getElementById('nervValue').textContent) || 50;
  const pool = score > 70 ? AUDIENCE_REACTIONS.positive : score > 40 ? AUDIENCE_REACTIONS.neutral : AUDIENCE_REACTIONS.negative;
  const numReact = Math.floor(Math.random() * 3) + 1;
  const indices = [...Array(8).keys()].sort(() => Math.random()-.5).slice(0, numReact);
  indices.forEach(i => {
    const el = document.getElementById(`aud${i}`);
    if (!el) return;
    const r = pool[Math.floor(Math.random()*pool.length)];
    el.querySelector('.audience-bubble').textContent = r.comment;
    el.classList.remove('react');
    void el.offsetWidth;
    el.classList.add('react');
    addTicker(AUDIENCE_EMOJIS[i], r.comment);
  });
}
function addTicker(emoji, comment) {
  const ticker = document.getElementById('audienceTicker');
  const bubble = document.createElement('div');
  bubble.className = 'ticker-bubble';
  bubble.innerHTML = `${emoji} <span>${comment}</span>`;
  ticker.appendChild(bubble);
  ticker.scrollLeft = ticker.scrollWidth;
  if (ticker.children.length > 15) ticker.children[1].remove();
}

// ============================================================
// FINISH & RESULTS
// ============================================================
function finishInterview() {
  stopRecording(); stopTimer();
  const m = MODES[state.mode];
  const words = state.wordCount;
  const mins = state.elapsedSec / 60 || 0.01;
  const wpm = Math.round(words / mins);
  const fillerPenalty = Math.min(state.fillerTotal * 5, 40);
  const speedPenalty = (wpm < 60 || wpm > 230) ? 20 : (wpm < 100 || wpm > 200) ? 10 : 0;
  const lengthBonus = Math.min(words / 2, 20);
  const total = Math.max(0, Math.min(100, 60 + lengthBonus - fillerPenalty - speedPenalty));

  document.getElementById('scoreWpm').textContent = wpm || '—';
  document.getElementById('scoreFiller').textContent = state.fillerTotal;
  document.getElementById('scoreTotal').textContent = Math.round(total);

  const rankMap = [[90,'S - 超水准发挥 🏆'],[75,'A - 表现优秀 ⭐'],[60,'B - 良好，继续加油 💪'],[40,'C - 需要更多练习 📚'],[0,'D - 加油，多练几次！🔥']];
  const rank = rankMap.find(([t]) => total >= t)[1];
  document.getElementById('resultTitle').textContent = `${rank}`;
  document.getElementById('resultSub').textContent = `共 ${state.elapsedSec} 秒 · ${words} 字 · ${m.title}`;

  const feedbacks = [];
  if (wpm >= 120 && wpm <= 180) feedbacks.push({ type: 'positive', text: `✅ 语速控制得很好（${wpm} 词/分），处于理想区间 120-180 词/分。` });
  else if (wpm > 180) feedbacks.push({ type: 'warning', text: `⚠️ 语速偏快（${wpm} 词/分），面试官可能跟不上。建议在关键词后短暂停顿。` });
  else if (wpm > 0) feedbacks.push({ type: 'warning', text: `⚠️ 语速偏慢（${wpm} 词/分），可以稍微提高节奏，展现自信。` });
  if (state.fillerTotal === 0) feedbacks.push({ type: 'positive', text: '✅ 本次发言未检测到填充词，语言非常流畅！' });
  else if (state.fillerTotal <= 3) feedbacks.push({ type: 'warning', text: `💬 检测到 ${state.fillerTotal} 个填充词，整体尚可。注意减少"嗯""那个"等口头禅。` });
  else feedbacks.push({ type: 'warning', text: `❗ 检测到 ${state.fillerTotal} 个填充词，建议多练习用停顿代替口头禅。` });
  if (words < 50) feedbacks.push({ type: 'warning', text: '📝 发言内容较少，建议使用提纲将回答扩展到60-120秒。' });
  else feedbacks.push({ type: 'positive', text: `✅ 发言内容充实（${words} 字），体现了表达能力。` });
  feedbacks.push({ type: 'tip', text: '💡 下次尝试用"首先、其次、最后"三段式结构组织答案，帮助面试官记忆。' });

  const fbList = document.getElementById('feedbackList');
  fbList.innerHTML = feedbacks.map(f => `<div class="fb-item fb-${f.type === 'positive' ? 'positive' : f.type === 'tip' ? 'tip' : 'warning'}">${f.text}</div>`).join('');
  document.getElementById('transcriptReview').textContent = state.transcript || '（没有录到文字，请检查麦克风权限）';
  showScreen('results');
}
function retryInterview() { showScreen('interview'); startInterview(); }
