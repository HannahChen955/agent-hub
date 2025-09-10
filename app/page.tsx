import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-24 sm:py-32">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px] opacity-5"></div>
        <div className="absolute left-1/2 top-0 -ml-6 h-px w-12 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-20"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="mx-auto max-w-4xl text-center">
            {/* Opening Statement */}
            <div className="mb-4">
              <p className="text-base text-gray-600 italic max-w-2xl mx-auto">
                "AI到底能为我的公司做什么？" —— 每个企业主都在思考的问题
              </p>
            </div>
            
            {/* Badge */}
            <div className="mb-6 flex justify-center">
              <div className="relative rounded-full px-4 py-1.5 text-sm leading-6 text-gray-600 ring-1 ring-gray-200 hover:ring-gray-300 bg-white/60 backdrop-blur-sm">
                <span className="font-semibold text-blue-600">✨ AI 驱动</span> 的数字化员工平台
              </div>
            </div>
            
            <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent sm:text-7xl">
              打造您的专属AI员工
            </h1>
            <p className="mt-4 text-2xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              定制化Agent服务，让AI赋能企业发展
            </p>
            <p className="mt-6 text-xl leading-8 text-gray-600 max-w-3xl mx-auto">
              未来的办公室里，人与AI完美协作，创造力被无限释放。
              <br />
              这个未来，从您的第一个专属Agent开始。
              <br />
              AI Agent就是您的专属数字员工 —— 它理解您的业务逻辑，执行您的工作流程，还能不断优化效率。
            </p>
            
            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              {/* Primary Button */}
              <Link
                href="/contact?type=buyer"
                className="group inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                发布问题
              </Link>
              
              {/* Secondary Buttons */}
              <Link
                href="/agents"
                className="group inline-flex items-center justify-center px-6 py-3 text-base font-medium text-gray-700 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200/60 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/50 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                Agent 市场
                <span className="ml-1.5 text-sm transition-transform group-hover:translate-x-1">→</span>
              </Link>
              
              <Link
                href="/contact?type=creator"
                className="group inline-flex items-center justify-center px-6 py-3 text-base font-medium text-gray-700 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200/60 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/50 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                上架 Agent
                <span className="ml-1.5 text-sm transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Q&A Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent sm:text-5xl mb-4">
              Agent能为您解决什么问题？
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              用真实场景告诉您，AI Agent如何成为您的得力助手
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Q&A Item 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  Q
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    收到500+份简历，人工筛选要花3天，有更快的方法吗？
                  </h3>
                </div>
              </div>
              <div className="flex items-start space-x-4 mt-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  A
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed">
                    招聘助手Agent可以在<span className="font-semibold text-blue-600">30分钟内完成筛选</span>，按匹配度排序，还能自动生成面试问题。
                  </p>
                </div>
              </div>
            </div>

            {/* Q&A Item 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  Q
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    每天要关注10+个行业网站，信息太多看不过来？
                  </h3>
                </div>
              </div>
              <div className="flex items-start space-x-4 mt-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  A
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed">
                    信息整理Agent会自动抓取、分析、总结，每天给您一份<span className="font-semibold text-purple-600">5分钟就能看完的行业简报</span>。
                  </p>
                </div>
              </div>
            </div>

            {/* Q&A Item 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  Q
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    客户咨询太多，人工客服成本高，怎么办？
                  </h3>
                </div>
              </div>
              <div className="flex items-start space-x-4 mt-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  A
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed">
                    智能客服Agent可以<span className="font-semibold text-indigo-600">24小时在线</span>，解决80%常见问题，复杂问题无缝转接人工。
                  </p>
                </div>
              </div>
            </div>

            {/* Q&A Item 4 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  Q
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    销售线索太多，跟进不及时容易丢单？
                  </h3>
                </div>
              </div>
              <div className="flex items-start space-x-4 mt-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  A
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed">
                    销售助手Agent会自动跟踪客户行为，提醒最佳联系时机，<span className="font-semibold text-orange-600">提高成单率30%</span>。
                  </p>
                </div>
              </div>
            </div>

            {/* Q&A Item 5 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  Q
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    业务数据分析耗时耗力，想要实时洞察？
                  </h3>
                </div>
              </div>
              <div className="flex items-start space-x-4 mt-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  A
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed">
                    数据分析Agent能<span className="font-semibold text-red-600">实时监控关键指标</span>，异常时自动预警，生成可视化报告。
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* More Scenarios CTA */}
          <div className="mt-8 text-center">
            <p className="text-lg text-gray-600 mb-4">
              联系我们了解更多应用场景
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-2 bg-blue-600 text-white font-medium text-sm rounded-lg hover:bg-blue-700 transition-colors"
            >
              立即咨询
              <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent sm:text-5xl">
              热门 Agent 用例
            </h2>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
              已为数百家企业解决实际问题，每个Agent都经过真实业务验证
            </p>
          </div>
          
          <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2">
            {/* Lead Enricher Card */}
            <div className="group relative bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 hover:border-blue-200 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1">
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold">
                  🔍
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">线索清洗专家</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                自动抓取、解析、补全、打分、去重、入库
              </p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">⏱ 交付时间</span>
                  <span className="font-semibold text-blue-600">3-5天</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">✅ 成功率</span>
                  <span className="font-semibold text-green-600">92%</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">📊 已服务</span>
                  <span className="font-semibold text-purple-600">156家企业</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">⭐ 评分</span>
                  <span className="font-semibold text-orange-600">4.8/5.0</span>
                </div>
              </div>
              
              <Link
                href="/agents/1"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 hover:shadow-lg group-hover:scale-105"
              >
                查看详情
                <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>

            {/* JD Matcher Card */}
            <div className="group relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100 hover:border-purple-200 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1">
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold">
                  🎯
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">JD 智能匹配</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                能力抽取、匹配评分、风险点、面试提纲生成
              </p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">⏱ 交付时间</span>
                  <span className="font-semibold text-purple-600">2-3天</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">✅ 成功率</span>
                  <span className="font-semibold text-green-600">88%</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">📊 已服务</span>
                  <span className="font-semibold text-purple-600">89家企业</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">⭐ 评分</span>
                  <span className="font-semibold text-orange-600">4.6/5.0</span>
                </div>
              </div>
              
              <Link
                href="/agents/2"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 hover:shadow-lg group-hover:scale-105"
              >
                查看详情
                <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>

            {/* Researcher Card */}
            <div className="group relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100 hover:border-green-200 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/10 hover:-translate-y-1 md:col-span-2 lg:col-span-1">
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-xl font-bold">
                  📊
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">行业研究员</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                资料抓取、去噪、要点抽取、结构化摘要、引用追溯
              </p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">⏱ 交付时间</span>
                  <span className="font-semibold text-green-600">5-7天</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">✅ 成功率</span>
                  <span className="font-semibold text-green-600">95%</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">📊 已服务</span>
                  <span className="font-semibold text-purple-600">67家企业</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">⭐ 评分</span>
                  <span className="font-semibold text-orange-600">4.9/5.0</span>
                </div>
              </div>
              
              <Link
                href="/agents/3"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 hover:shadow-lg group-hover:scale-105"
              >
                查看详情
                <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-20 sm:py-28 bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,.03)_50%,transparent_75%)] bg-[length:60px_60px]"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent sm:text-5xl mb-4">
              简单四步，快速交付
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              从需求到交付，全程透明化管理，让AI为你工作
            </p>
          </div>
          
          <div className="grid gap-8 md:gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <div className="group relative text-center">
              <div className="relative mb-6">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  1
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 mx-auto w-20 h-20"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">提需求</h3>
              <p className="text-gray-600 leading-relaxed">
                描述你要解决的问题<br />
                我们快速评估可行性
              </p>
            </div>
            
            <div className="group relative text-center">
              <div className="relative mb-6">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  2
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 mx-auto w-20 h-20"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">出小样</h3>
              <p className="text-gray-600 leading-relaxed">
                7天内交付可运行Demo<br />
                验证核心功能和效果
              </p>
            </div>
            
            <div className="group relative text-center">
              <div className="relative mb-6">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-600 text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  3
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-400 to-green-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 mx-auto w-20 h-20"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">上线</h3>
              <p className="text-gray-600 leading-relaxed">
                满意后正式启用<br />
                集成到你的业务流程
              </p>
            </div>
            
            <div className="group relative text-center">
              <div className="relative mb-6">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  4
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-400 to-red-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300 mx-auto w-20 h-20"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">持续优化</h3>
              <p className="text-gray-600 leading-relaxed">
                根据反馈不断改进<br />
                确保长期稳定运行
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expectations Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent sm:text-5xl mb-4">
                诚实的话
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                我们相信透明沟通胜过过度承诺，让我们聊聊AI能做什么，不能做什么
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-orange-100">
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
                <p className="text-xl font-medium text-gray-800 mb-8">
                  我们致力于通过AI优化您的业务流程，提高工作效率，但我们也需要坦诚地分享现实情况：
                </p>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-green-700 mb-3 flex items-center">
                        <span className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-3 text-sm">✓</span>
                        AI可以做什么
                      </h3>
                      <ul className="space-y-2 text-gray-600">
                        <li>• 在特定环节显著提升效率和生产力</li>
                        <li>• 自动化重复性、规则性工作流程</li>
                        <li>• 提供数据分析和洞察支持</li>
                        <li>• 优化现有业务流程的关键节点</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-amber-700 mb-3 flex items-center">
                        <span className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center mr-3 text-sm">!</span>
                        现阶段的限制
                      </h3>
                      <ul className="space-y-2 text-gray-600">
                        <li>• AI尚无法完成全链条自治工作</li>
                        <li>• 需要人工监督确保结果质量</li>
                        <li>• 实施需要时间和人员培训成本</li>
                        <li>• 效果会随使用熟练度逐步显现</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 rounded-2xl p-6 mt-8">
                  <h3 className="text-lg font-semibold text-blue-800 mb-4">我们的承诺</h3>
                  <p className="text-gray-700">
                    我们不会承诺AI能颠覆您的整套业务逻辑，也不会提供"一键解决所有问题"的方案。
                    相反，我们专注于<span className="font-semibold text-blue-700">点对点的渐进式改进</span>，
                    帮您在具体环节实现实际效益，并提供必要的培训支持，确保您的团队能充分发挥AI工具的价值。
                  </p>
                </div>
                
                <div className="bg-green-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-green-800 mb-4">合理期待</h3>
                  <p className="text-gray-700">
                    <span className="font-semibold text-green-700">收益是确实存在的</span>，但需要循序渐进。
                    就像学习任何新工具一样，前期投入培训时间，后期收益会随着使用熟练度和应用范围的扩大而越来越明显。
                    我们会和您一起，一步步构建适合您业务的AI解决方案。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent sm:text-5xl mb-4">
              值得信赖的合作伙伴
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              用数据说话，用结果证明价值
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto">
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="group text-center p-10 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:shadow-2xl hover:shadow-blue-500/15 transition-all duration-300 hover:-translate-y-2">
                <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">98%</div>
                <p className="text-xl font-bold text-gray-800 mb-3">一次通过率</p>
                <p className="text-base text-gray-600 leading-relaxed">严格质检，确保交付质量</p>
              </div>
              <div className="group text-center p-10 rounded-3xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 hover:shadow-2xl hover:shadow-purple-500/15 transition-all duration-300 hover:-translate-y-2">
                <div className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">24h</div>
                <p className="text-xl font-bold text-gray-800 mb-3">平均响应时间</p>
                <p className="text-base text-gray-600 leading-relaxed">快速响应，及时解决问题</p>
              </div>
              <div className="group text-center p-10 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 hover:shadow-2xl hover:shadow-green-500/15 transition-all duration-300 hover:-translate-y-2">
                <div className="text-6xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">500+</div>
                <p className="text-xl font-bold text-gray-800 mb-3">成功案例</p>
                <p className="text-base text-gray-600 leading-relaxed">丰富经验，值得信赖</p>
              </div>
            </div>
          </div>
          
          {/* Final CTA */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-4">准备开始了吗？</h3>
              <p className="text-xl mb-8 text-blue-100">让AI为你的业务赋能，体验数字化员工的威力</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact?type=buyer"
                  className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  立即咨询
                  <span className="ml-2">→</span>
                </Link>
                <Link
                  href="/agents"
                  className="inline-flex items-center px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/30 transition-all duration-300 hover:scale-105 border border-white/20"
                >
                  浏览Agent
                  <span className="ml-2">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
