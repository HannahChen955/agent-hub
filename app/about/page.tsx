export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent sm:text-5xl mb-6">
              关于 Superme Club
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              我们相信，<span className="font-semibold text-blue-600">AI的价值不是明天的承诺，而是今天就能改变的每一个场景</span>。
            </p>
          </div>

          {/* Our Team */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-2xl p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">我们的团队</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                我们是一群来自不同行业的伙伴——有的具备深厚的技术背景，有的在传统行业中积累了丰富的实践经验。
                虽然职业路径各不相同，但我们对AI有着相同的愿景与信念：未来的世界，必然需要无处不在的AI。
              </p>
            </div>
          </section>

          {/* Our Mission */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">我们的使命</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                我们相信，越早去拥抱AI，企业就越能抓住新的机遇。AI的变革带来了挑战，但更孕育着巨大的机会。
                未来属于那些敢于探索、勇于尝试、对AI更加开放的一群人。
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                我们深知，从传统行业走向AI驱动的未来，并不是一蹴而就的过程。因为我们对传统行业流程有深刻的理解，
                所以我们更能看见转型背后的真实痛点与路径。正因如此，我们能够陪伴企业一起走过这段转型之路，
                让AI从概念真正落地，成为驱动业务升级和创新的引擎。
              </p>
            </div>
          </section>

          {/* Team Members */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">创始团队</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center group">
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-2xl font-bold mx-auto shadow-lg group-hover:scale-105 transition-transform duration-300">
                    N
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Nova Chen</h3>
                <p className="text-blue-600 font-medium mb-3">产品总监 & 增长负责人</p>
                <p className="text-gray-600 italic">
                  "好的产品让复杂的事情变简单。用户不需要懂什么是AI Agent，他们只需要知道——这能解决我的问题。"
                </p>
                <div className="mt-4 text-sm text-gray-500">
                  前阿里产品专家 | 5年AI产品经验
                </div>
              </div>

              <div className="text-center group">
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-2xl font-bold mx-auto shadow-lg group-hover:scale-105 transition-transform duration-300">
                    K
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Kite Wu</h3>
                <p className="text-purple-600 font-medium mb-3">技术架构师 & 工程总监</p>
                <p className="text-gray-600 italic">
                  "AI不是魔法，是工程。与其追求完美的未来系统，不如先让现有流程提高30%的效率。"
                </p>
                <div className="mt-4 text-sm text-gray-500">
                  前字节跳动高级工程师 | AI架构专家
                </div>
              </div>

              <div className="text-center group">
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-2xl font-bold mx-auto shadow-lg group-hover:scale-105 transition-transform duration-300">
                    F
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Flow Zhang</h3>
                <p className="text-green-600 font-medium mb-3">运营总监 & 客户成功</p>
                <p className="text-gray-600 italic">
                  "最好的AI应用，是让客户忘记它的存在。当工作变得更顺畅时，技术就成功了。"
                </p>
                <div className="mt-4 text-sm text-gray-500">
                  前腾讯运营专家 | 企业服务老兵
                </div>
              </div>
            </div>
          </section>

          {/* User Testimonials */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">来自用户的声音</h2>
            <div className="space-y-8">
              {/* Testimonial 1 */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                    李
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-gray-900">李明 (创始人)</h4>
                      <span className="text-sm text-gray-500">• 某跨境电商公司</span>
                    </div>
                    <p className="text-gray-700 mb-3 leading-relaxed">
                      "我们之前花了3个月时间手动整理客户线索，效率很低。
                      使用Superme Club的线索清洗专家后，<span className="font-semibold text-blue-600">一周内就有了可用版本</span>，
                      现在每天能自动处理上千条线索，准确率达到92%。真的是质的飞跃！"
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>⭐⭐⭐⭐⭐ 2024年1月</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                    张
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-gray-900">张小雨</h4>
                      <span className="text-sm text-gray-500">• 独立开发者</span>
                    </div>
                    <p className="text-gray-700 mb-3 leading-relaxed">
                      "作为个人开发者，我需要一个能帮我做市场调研的助手。
                      <span className="font-semibold text-purple-600">结果页一看就懂，省掉了漫长的需求对齐过程</span>。
                      现在每周都用行业研究员来分析竞品和市场趋势，节省了大量时间。"
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>⭐⭐⭐⭐⭐ 2024年2月</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                    王
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-gray-900">王总 (HR总监)</h4>
                      <span className="text-sm text-gray-500">• 某科技公司</span>
                    </div>
                    <p className="text-gray-700 mb-3 leading-relaxed">
                      "招聘简历筛选一直是我们的痛点，每天几百份简历看不过来。
                      JD智能匹配系统帮我们<span className="font-semibold text-green-600">提升了5倍筛选效率</span>，
                      还能自动生成面试问题。遇到问题先试跑一下，心里有数！"
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>⭐⭐⭐⭐⭐ 2024年3月</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial 4 */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                    陈
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-gray-900">陈佳 (运营经理)</h4>
                      <span className="text-sm text-gray-500">• 某互联网公司</span>
                    </div>
                    <p className="text-gray-700 mb-3 leading-relaxed">
                      "我们需要实时监测品牌声量和用户反馈。社媒内容监测员不仅能24小时工作，
                      还能自动分类情感和提取关键洞察。<span className="font-semibold text-orange-600">投入产出比超过了预期</span>，
                      现在已经成为我们运营工作的重要助手。"
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>⭐⭐⭐⭐⭐ 2024年3月</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">我们的价值观</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                <div className="text-2xl mb-3">🎯</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">结果导向</h3>
                <p className="text-gray-600">用可验证的结果说话，每个Agent都有真实案例和量化指标</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
                <div className="text-2xl mb-3">🚀</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">快速迭代</h3>
                <p className="text-gray-600">小步快跑，持续优化，用最短时间交付最大价值</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                <div className="text-2xl mb-3">🤝</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">客户成功</h3>
                <p className="text-gray-600">客户的成功就是我们的成功，提供全程支持和优化服务</p>
              </div>
              
              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-100">
                <div className="text-2xl mb-3">🔒</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">安全可靠</h3>
                <p className="text-gray-600">严格的数据安全和隐私保护，让企业放心使用</p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">加入我们的数字化转型之旅</h3>
              <p className="text-lg mb-6 text-blue-100">
                让AI为你的业务赋能，体验真正的数字化员工
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact?type=buyer"
                  className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  开始咨询
                  <span className="ml-2">→</span>
                </a>
                <a
                  href="/agents"
                  className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/30 transition-colors border border-white/20"
                >
                  浏览Agent
                  <span className="ml-2">→</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}