export default function EnterprisePage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent sm:text-5xl mb-6">
              企业合作
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              携手共创，为您的企业发展赋能量
            </p>
          </div>

          {/* Attention Section */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">感谢您的关注</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                我们专注于 Superme Club 平台的关注，作为一个专注于AI数字化员工的平台，我们打造了开放效的业务流程，
                希助更多有才华的人被看见。推荐人通过自己的观察和连接能力，主动促成优秀人才和好机会的相遇。
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                为了确保我们信息的真实性和质量，我们针对每个业务开发了独特的功能。我们的团队正在努力开发
                这一功能，预计将在近期上线。
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed mt-4">
                在此期间，如果您有任何问题或实体合作意向，请通过以下方式与我们联系。我们的专业团队将竭诚为您服务，
                通过这种途径为信任您的企业做出见证。
              </p>

              <div className="mt-6 p-4 bg-blue-100 rounded-lg border-l-4 border-blue-500">
                <h3 className="font-semibold text-blue-800 mb-2">我们的承诺</h3>
                <p className="text-blue-700">
                  我们深受各大企业信赖，希望与您一起为更多企业的数字化转型提供优质的AI员工解决方案，
                  通过这项业务为您的企业实现更大的成功。
                </p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">联系我们</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {/* Contact Methods */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">商务合作邮箱</h3>
                    <p className="text-blue-600 font-medium">business@superme.club</p>
                    <p className="text-sm text-gray-500 mt-1">工作日24小时内回复</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">商务合作热线</h3>
                    <p className="text-green-600 font-medium">400-888-9999</p>
                    <p className="text-sm text-gray-500 mt-1">工作日 9:00-18:00</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">办公地址</h3>
                    <p className="text-purple-600 font-medium">北京市朝阳区</p>
                    <p className="text-sm text-gray-500 mt-1">建国路88号SOHO现代城</p>
                    <p className="text-sm text-gray-500">A座15层1501室</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">微信客服</h3>
                    <p className="text-emerald-600 font-medium">Superme_Service</p>
                    <p className="text-sm text-gray-500 mt-1">添加时请注明来意</p>
                  </div>
                </div>
              </div>

              {/* Business Info */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">合作详情</h3>
                <div className="space-y-4 text-sm text-gray-600">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">合作类型</h4>
                    <ul className="list-disc list-inside space-y-1">
                      <li>AI Agent 定制开发合作</li>
                      <li>企业数字化转型咨询</li>
                      <li>行业解决方案合作伙伴</li>
                      <li>技术授权与白标合作</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">服务承诺</h4>
                    <ul className="list-disc list-inside space-y-1">
                      <li>7×24小时技术支持</li>
                      <li>专属客户成功经理</li>
                      <li>定期业务回顾与优化</li>
                      <li>灵活的合作模式</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Cooperation Process */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">合作流程</h2>
            <div className="grid gap-6 md:grid-cols-4">
              <div className="text-center group">
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                    1
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">联系我们</h3>
                <p className="text-sm text-gray-600">
                  通过邮件或电话与我们联系，说明您的合作意向
                </p>
              </div>

              <div className="text-center group">
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                    2
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">需求确认</h3>
                <p className="text-sm text-gray-600">
                  我们的专业团队与您深入沟通，确认具体的合作需求
                </p>
              </div>

              <div className="text-center group">
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white text-xl font-bold mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                    3
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">发布职位</h3>
                <p className="text-sm text-gray-600">
                  职位信息在平台上发布，或与现有的优质人选匹配
                </p>
              </div>

              <div className="text-center group">
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-xl font-bold mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                    4
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">人才推荐</h3>
                <p className="text-sm text-gray-600">
                  提供优质的候选人推荐，协助您与合适人才
                </p>
              </div>
            </div>
          </section>

          {/* Final Note */}
          <section className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">期待与您的合作，共同创造更大的价值</h3>
              <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                让我们携手推动企业数字化转型，用AI技术创造更美好的商业未来
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}