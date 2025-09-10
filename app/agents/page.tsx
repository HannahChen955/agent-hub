import Link from "next/link";

const agents = [
  {
    id: 1,
    name: "智能线索清洗专家",
    description: "自动抓取、清洗、补全销售线索，提升销售效率",
    capabilities: ["网页抓取", "数据去重", "邮箱验证", "公司信息补全"],
    successRate: 92,
    avgDeliveryDays: "3-5天",
    reuseCount: 156,
    rating: 4.8,
    price: "¥5,000起",
    category: "销售增长"
  },
  {
    id: 2,
    name: "JD 智能匹配系统",
    description: "精准匹配简历与职位，自动生成面试建议",
    capabilities: ["能力抽取", "匹配评分", "风险识别", "面试题生成"],
    successRate: 88,
    avgDeliveryDays: "2-3天",
    reuseCount: 89,
    rating: 4.6,
    price: "¥3,000起",
    category: "人力资源"
  },
  {
    id: 3,
    name: "行业研究分析师",
    description: "深度行业研究，结构化输出专业报告",
    capabilities: ["资料抓取", "信息去噪", "要点提取", "报告生成"],
    successRate: 95,
    avgDeliveryDays: "5-7天",
    reuseCount: 67,
    rating: 4.9,
    price: "¥8,000起",
    category: "市场研究"
  },
  {
    id: 4,
    name: "客户反馈分析器",
    description: "自动分析客户评价，提取关键洞察和改进建议",
    capabilities: ["情感分析", "主题提取", "趋势识别", "报告生成"],
    successRate: 90,
    avgDeliveryDays: "2-4天",
    reuseCount: 45,
    rating: 4.7,
    price: "¥4,000起",
    category: "客户服务"
  },
  {
    id: 5,
    name: "社媒内容监测员",
    description: "全网监测品牌声量，实时预警负面信息",
    capabilities: ["全网监测", "情感分析", "预警通知", "竞品分析"],
    successRate: 93,
    avgDeliveryDays: "3-5天",
    reuseCount: 78,
    rating: 4.8,
    price: "¥6,000起",
    category: "品牌管理"
  }
];

export default function AgentsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Agent 市场
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            选择合适的数字化员工，让 AI 为你工作
          </p>
        </div>

        {/* Filter Section (简化版) */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button className="rounded-full border px-4 py-2 text-sm hover:bg-gray-50">
            全部
          </button>
          <button className="rounded-full border px-4 py-2 text-sm hover:bg-gray-50">
            销售增长
          </button>
          <button className="rounded-full border px-4 py-2 text-sm hover:bg-gray-50">
            人力资源
          </button>
          <button className="rounded-full border px-4 py-2 text-sm hover:bg-gray-50">
            市场研究
          </button>
          <button className="rounded-full border px-4 py-2 text-sm hover:bg-gray-50">
            客户服务
          </button>
          <button className="rounded-full border px-4 py-2 text-sm hover:bg-gray-50">
            品牌管理
          </button>
        </div>

        {/* Agents Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <div key={agent.id} className="rounded-lg border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-2 flex items-start justify-between">
                <h3 className="text-xl font-semibold">{agent.name}</h3>
                <span className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary">
                  {agent.category}
                </span>
              </div>
              
              <p className="mb-4 text-sm text-gray-600">
                {agent.description}
              </p>
              
              <div className="mb-4 flex flex-wrap gap-1">
                {agent.capabilities.map((cap, idx) => (
                  <span key={idx} className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
                    {cap}
                  </span>
                ))}
              </div>
              
              <div className="mb-4 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">成功率</span>
                  <span className="font-medium">{agent.successRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">交付时间</span>
                  <span className="font-medium">{agent.avgDeliveryDays}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">服务次数</span>
                  <span className="font-medium">{agent.reuseCount}次</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">用户评分</span>
                  <span className="font-medium">⭐ {agent.rating}/5.0</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between border-t pt-4">
                <span className="text-lg font-semibold text-primary">
                  {agent.price}
                </span>
                <Link
                  href={`/agents/${agent.id}`}
                  className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
                >
                  查看详情
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 rounded-lg bg-gray-50 p-8 text-center">
          <h2 className="text-2xl font-semibold">没有找到合适的 Agent？</h2>
          <p className="mt-2 text-gray-600">
            告诉我们你的需求，我们为你定制专属解决方案
          </p>
          <Link
            href="/contact?type=buyer"
            className="mt-4 inline-block rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90"
          >
            定制 Agent
          </Link>
        </div>
      </div>
    </div>
  );
}