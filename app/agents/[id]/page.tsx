import Link from "next/link";

const agents = {
  "1": {
    id: 1,
    name: "智能线索清洗专家",
    description: "自动抓取、清洗、补全销售线索，大幅提升销售团队效率",
    longDescription: `专为B2B销售团队设计的智能线索处理系统。通过先进的数据抓取和清洗技术，
    自动从多个数据源收集潜在客户信息，进行去重、验证和补全，最终输出高质量的销售线索。
    系统支持批量处理，可以在短时间内处理数万条数据。`,
    capabilities: ["网页抓取", "数据去重", "邮箱验证", "公司信息补全", "决策人识别", "行业分类"],
    successRate: 92,
    avgDeliveryDays: "3-5天",
    reuseCount: 156,
    rating: 4.8,
    price: "¥5,000起",
    category: "销售增长",
    whatItCanDo: [
      "从LinkedIn、企查查等平台批量抓取企业信息",
      "自动验证邮箱地址有效性",
      "补全缺失的公司规模、行业、联系方式等信息",
      "识别关键决策人及其职位",
      "去除重复和无效数据",
      "按照自定义规则对线索进行评分和分类"
    ],
    whatItCannotDo: [
      "保证100%的邮箱送达率",
      "获取非公开的内部信息",
      "违反平台服务条款的数据抓取"
    ],
    inputExample: `输入示例（CSV格式）：
公司名称,网址
阿里巴巴,alibaba.com
腾讯,tencent.com
字节跳动,bytedance.com`,
    outputExample: `输出示例（增强后的CSV）：
公司名称,网址,行业,规模,决策人,职位,邮箱,电话,评分
阿里巴巴,alibaba.com,电子商务,10000+,张勇,CEO,verified@alibaba.com,+86-571-xxxx,95
腾讯,tencent.com,互联网,10000+,马化腾,CEO,verified@tencent.com,+86-755-xxxx,95
字节跳动,bytedance.com,互联网,10000+,梁汝波,CEO,verified@bytedance.com,+86-10-xxxx,93`,
    cases: [
      {
        client: "某SaaS公司",
        problem: "销售团队手动搜集线索效率低，数据质量参差不齐",
        solution: "部署线索清洗系统，自动化处理流程",
        result: "线索质量提升80%，销售效率提升3倍"
      },
      {
        client: "某咨询公司",
        problem: "大量潜在客户数据分散在不同平台",
        solution: "整合多数据源，统一清洗和管理",
        result: "获客成本降低60%，转化率提升40%"
      }
    ],
    sla: {
      responseTime: "4小时内响应",
      deliveryTime: "3-5个工作日交付",
      supportLevel: "工作日9:00-18:00在线支持",
      accuracy: "数据准确率≥90%"
    }
  },
  "2": {
    id: 2,
    name: "JD 智能匹配系统",
    description: "精准匹配简历与职位，自动生成面试建议",
    longDescription: `基于NLP技术的智能招聘辅助系统，能够深度理解职位要求和候选人简历，
    进行精准匹配并给出详细的评估报告。系统不仅能识别硬技能匹配度，
    还能分析软技能、文化契合度等维度，为HR团队提供全方位的决策支持。`,
    capabilities: ["能力抽取", "匹配评分", "风险识别", "面试题生成", "薪资建议", "背景分析"],
    successRate: 88,
    avgDeliveryDays: "2-3天",
    reuseCount: 89,
    rating: 4.6,
    price: "¥3,000起",
    category: "人力资源",
    whatItCanDo: [
      "解析JD和简历，提取关键技能要求",
      "多维度评估候选人与岗位的匹配度",
      "识别潜在风险点（如频繁跳槽、技能断层等）",
      "生成个性化的面试问题和评估维度",
      "提供薪资谈判建议",
      "批量处理大量简历"
    ],
    whatItCannotDo: [
      "替代人工面试决策",
      "验证简历真实性",
      "预测候选人未来表现"
    ],
    inputExample: `输入：
- 职位描述（JD文本）
- 候选人简历（PDF/Word格式）
- 评估重点（可选）`,
    outputExample: `输出示例：
匹配度：85%
技能匹配：
- Python: ✅ 精通（5年经验）
- 机器学习: ✅ 熟练（3年项目经验）
- 团队管理: ⚠️ 有限（仅1年经验）

风险提示：
- 最近2年换工作3次，稳定性存疑
- 缺乏大型项目管理经验

面试建议：
1. 深入了解频繁换工作的原因
2. 考察Python在实际项目中的应用
3. 评估团队协作和沟通能力`,
    cases: [
      {
        client: "某互联网公司",
        problem: "技术岗位简历筛选耗时长，容易遗漏优质候选人",
        solution: "部署JD匹配系统，自动化初筛",
        result: "筛选效率提升5倍，优质候选人识别率提升30%"
      }
    ],
    sla: {
      responseTime: "2小时内响应",
      deliveryTime: "2-3个工作日交付",
      supportLevel: "工作日9:00-18:00在线支持",
      accuracy: "匹配准确率≥85%"
    }
  },
  "3": {
    id: 3,
    name: "行业研究分析师",
    description: "深度行业研究，结构化输出专业报告",
    longDescription: `专业的行业研究自动化系统，能够从海量信息源中提取、分析和总结行业动态。
    系统整合公开数据、新闻报道、研究报告等多维度信息，生成结构化、可视化的行业分析报告，
    为企业战略决策提供数据支撑。`,
    capabilities: ["资料抓取", "信息去噪", "要点提取", "报告生成", "趋势分析", "竞品监测"],
    successRate: 95,
    avgDeliveryDays: "5-7天",
    reuseCount: 67,
    rating: 4.9,
    price: "¥8,000起",
    category: "市场研究",
    whatItCanDo: [
      "全网搜集行业相关信息",
      "过滤低质量和重复信息",
      "提取关键数据和观点",
      "生成结构化研究报告",
      "识别行业趋势和机会",
      "监测竞争对手动态"
    ],
    whatItCannotDo: [
      "获取付费数据库内容",
      "进行一手市场调研",
      "提供投资建议"
    ],
    inputExample: `输入要求：
- 研究主题：新能源汽车行业分析
- 重点关注：市场规模、主要玩家、技术趋势
- 时间范围：2023-2024年
- 地域范围：中国市场`,
    outputExample: `输出大纲：
1. 执行摘要
2. 市场概况
   - 市场规模：2024年预计达到XX万亿
   - 增长率：同比增长XX%
3. 主要玩家分析
   - 特斯拉：市场份额XX%
   - 比亚迪：市场份额XX%
4. 技术发展趋势
   - 固态电池技术突破
   - 自动驾驶进展
5. 机会与挑战
6. 结论与建议`,
    cases: [
      {
        client: "某投资机构",
        problem: "需要快速了解新兴行业动态",
        solution: "定制行业研究系统",
        result: "研究效率提升10倍，决策速度加快"
      }
    ],
    sla: {
      responseTime: "24小时内响应",
      deliveryTime: "5-7个工作日交付",
      supportLevel: "工作日9:00-18:00在线支持",
      accuracy: "信息准确率≥95%"
    }
  }
};

export default function AgentDetailPage({ params }: { params: { id: string } }) {
  const agent = agents[params.id as keyof typeof agents] || agents["1"];

  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
              <Link href="/agents" className="hover:text-gray-700">
                Agent 市场
              </Link>
              <span>/</span>
              <span>{agent.name}</span>
            </div>
            
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-bold text-gray-900">
                  {agent.name}
                </h1>
                <p className="mt-2 text-xl text-gray-600">
                  {agent.description}
                </p>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                {agent.category}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="mb-8 grid grid-cols-2 gap-4 rounded-lg bg-gray-50 p-6 sm:grid-cols-5">
            <div>
              <div className="text-2xl font-bold text-primary">{agent.successRate}%</div>
              <div className="text-sm text-gray-600">成功率</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{agent.avgDeliveryDays}</div>
              <div className="text-sm text-gray-600">交付时间</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{agent.reuseCount}</div>
              <div className="text-sm text-gray-600">服务次数</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">⭐ {agent.rating}</div>
              <div className="text-sm text-gray-600">用户评分</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{agent.price}</div>
              <div className="text-sm text-gray-600">起步价</div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <section>
                <h2 className="mb-4 text-2xl font-semibold">详细介绍</h2>
                <p className="text-gray-600 whitespace-pre-line">
                  {agent.longDescription}
                </p>
              </section>

              {/* Capabilities */}
              <section>
                <h2 className="mb-4 text-2xl font-semibold">核心能力</h2>
                <div className="flex flex-wrap gap-2">
                  {agent.capabilities.map((cap, idx) => (
                    <span key={idx} className="rounded-full bg-primary/10 px-3 py-1 text-sm">
                      {cap}
                    </span>
                  ))}
                </div>
              </section>

              {/* What it can/cannot do */}
              <section>
                <h2 className="mb-4 text-2xl font-semibold">能力边界</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-2 font-semibold text-green-700">✅ 能够做到</h3>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {agent.whatItCanDo.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-red-700">❌ 无法做到</h3>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {agent.whatItCannotDo.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Input/Output Examples */}
              <section>
                <h2 className="mb-4 text-2xl font-semibold">输入输出示例</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-2 font-semibold">输入示例</h3>
                    <pre className="rounded-lg bg-gray-100 p-4 text-sm overflow-x-auto">
                      {agent.inputExample}
                    </pre>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">输出示例</h3>
                    <pre className="rounded-lg bg-gray-100 p-4 text-sm overflow-x-auto">
                      {agent.outputExample}
                    </pre>
                  </div>
                </div>
              </section>

              {/* Cases */}
              <section>
                <h2 className="mb-4 text-2xl font-semibold">成功案例</h2>
                <div className="space-y-4">
                  {agent.cases.map((case_, idx) => (
                    <div key={idx} className="rounded-lg border p-4">
                      <h3 className="font-semibold">{case_.client}</h3>
                      <p className="mt-2 text-sm text-gray-600">
                        <strong>问题：</strong>{case_.problem}
                      </p>
                      <p className="mt-1 text-sm text-gray-600">
                        <strong>方案：</strong>{case_.solution}
                      </p>
                      <p className="mt-1 text-sm text-green-700">
                        <strong>成果：</strong>{case_.result}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="sticky top-24 rounded-lg border bg-white p-6 shadow-sm">
                <div className="mb-4 text-3xl font-bold text-primary">
                  {agent.price}
                </div>
                
                <div className="mb-6 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">响应时间</span>
                    <span>{agent.sla.responseTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">交付周期</span>
                    <span>{agent.sla.deliveryTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">支持服务</span>
                    <span>{agent.sla.supportLevel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">质量保证</span>
                    <span>{agent.sla.accuracy}</span>
                  </div>
                </div>
                
                <Link
                  href={`/contact?type=buyer&agent=${agent.name}`}
                  className="block w-full rounded-md bg-primary py-3 text-center text-sm font-semibold text-white hover:bg-primary/90"
                >
                  立即定制
                </Link>
                
                <p className="mt-4 text-center text-xs text-gray-500">
                  所有交易线下完成，专人对接
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}