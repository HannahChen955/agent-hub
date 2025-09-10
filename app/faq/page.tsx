"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "\"结果即简历\"是啥？",
    answer: "不是口头描述，而是可运行的结果页：有 Demo、有指标、有证据。"
  },
  {
    question: "怎么防抄？",
    answer: "核心在服务端执行与评测/路由/数据闭环；我们交付使用权与服务，不外发核心配方。"
  },
  {
    question: "我应该发\"任务\"还是选\"Agent\"？",
    answer: "先逛 Agent；没有合适的再发任务，我们会匹配给合适的创作者。"
  },
  {
    question: "多久能看到结果？",
    answer: "一般 7 天内给出小样（可运行 Demo）。"
  },
  {
    question: "收费怎么计算？",
    answer: "可一次性、订阅或按次；若涉及外部 API，会透明列出成本。"
  },
  {
    question: "遇到分歧怎么办？",
    answer: "用里程碑托管金；有争议可申请仲裁。"
  },
  {
    question: "可以私有化部署吗？",
    answer: "可以，走白标容器方案，远程更新策略与评测。"
  },
  {
    question: "我的数据安全吗？",
    answer: "我们做脱敏与最小权限；你可以申请导出与删除。"
  },
  {
    question: "Agent 能替代员工吗？",
    answer: "有些岗位能部分替代，多数更像\\\"助手\\\"。"
  },
  {
    question: "支持哪些工具？",
    answer: "常见 CRM、邮箱、表格、爬取等；具体见 Agent 详情。"
  },
  {
    question: "怎么成为创作者？",
    answer: "注册、阅读 Creator Policy、上架 Agent，通过抽测就能开工。"
  },
  {
    question: "你们和市面上产品有啥不同？",
    answer: "我们像\\\"招聘网站\\\"，但上架的是\\\"会干活的数字员工\\\"，用结果说话并有 SLA 托底。"
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent sm:text-5xl mb-6">
              常见问题
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              关于 Superme Club 的常见问题解答
            </p>
          </div>

          {/* FAQ List */}
          <div className="space-y-4 mb-16">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="group rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-200"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between p-6 text-left hover:bg-gray-50/50 rounded-xl transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0">
                    <ChevronDown
                      className={`h-5 w-5 text-gray-400 transition-all duration-200 ${
                        openIndex === index ? "rotate-180 text-blue-600" : ""
                      }`}
                    />
                  </div>
                </button>
                
                {openIndex === index && (
                  <div className="border-t border-gray-100 px-6 pb-6 pt-4 animate-in slide-in-from-top-1 duration-200">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Still have questions CTA */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-4">还有其他问题？</h2>
              <p className="text-lg mb-6 text-blue-100">
                我们的专业团队随时准备为您提供帮助
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:hannahchen955@gmail.com"
                  className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  发送邮件
                  <span className="ml-2">→</span>
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/30 transition-colors border border-white/20"
                >
                  在线咨询
                  <span className="ml-2">→</span>
                </a>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-sm text-blue-100">
                  💬 工作日通常在 4 小时内回复 | 📧 24/7 邮件支持
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}