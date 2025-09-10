"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function ContactPage() {
  const searchParams = useSearchParams();
  const defaultType = searchParams.get("type") || "buyer";
  const agentName = searchParams.get("agent") || "";
  
  const [activeTab, setActiveTab] = useState(defaultType);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleBuyerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      type: "buyer",
      company: formData.get("company"),
      contact: {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone")
      },
      problem: formData.get("problem"),
      deadline: formData.get("deadline"),
      budget: formData.get("budget"),
      notes: formData.get("notes")
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        setSuccess(true);
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (error) {
      console.error("提交失败:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatorSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      type: "creator",
      name: formData.get("agentName"),
      creatorName: formData.get("creatorName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      what_it_does: formData.get("whatItDoes"),
      price: formData.get("price"),
      deliveryDays: formData.get("deliveryDays"),
      notes: formData.get("notes")
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        setSuccess(true);
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (error) {
      console.error("提交失败:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            联系我们
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            选择你的身份，我们为你提供专属服务
          </p>

          {/* Tab Navigation */}
          <div className="mt-8 flex rounded-lg bg-gray-100 p-1">
            <button
              onClick={() => setActiveTab("buyer")}
              className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "buyer"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              我是需求方
            </button>
            <button
              onClick={() => setActiveTab("creator")}
              className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "creator"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              我是创作者
            </button>
          </div>

          {/* Success Message */}
          {success && (
            <div className="mt-6 rounded-lg bg-green-50 p-4 text-green-800">
              提交成功！我们会尽快与你联系。
            </div>
          )}

          {/* Buyer Form */}
          {activeTab === "buyer" && (
            <form onSubmit={handleBuyerSubmit} className="mt-8 space-y-6">
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                  公司名称 *
                </label>
                <input
                  type="text"
                  name="company"
                  id="company"
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    联系人 *
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    手机号
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  邮箱 *
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="problem" className="block text-sm font-medium text-gray-700">
                  你要解决什么问题？ *
                </label>
                <textarea
                  name="problem"
                  id="problem"
                  rows={4}
                  required
                  defaultValue={agentName ? `我对"${agentName}"感兴趣，想了解更多细节` : ""}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="请描述你的需求和期望的结果"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="deadline" className="block text-sm font-medium text-gray-700">
                    期望交付时间
                  </label>
                  <input
                    type="date"
                    name="deadline"
                    id="deadline"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-gray-700">
                    预算范围
                  </label>
                  <select
                    name="budget"
                    id="budget"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="">请选择</option>
                    <option value="5000以下">5,000元以下</option>
                    <option value="5000-10000">5,000-10,000元</option>
                    <option value="10000-30000">10,000-30,000元</option>
                    <option value="30000-50000">30,000-50,000元</option>
                    <option value="50000以上">50,000元以上</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                  补充信息
                </label>
                <textarea
                  name="notes"
                  id="notes"
                  rows={3}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="其他需要说明的信息"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
              >
                {loading ? "提交中..." : "提交需求"}
              </button>
            </form>
          )}

          {/* Creator Form */}
          {activeTab === "creator" && (
            <form onSubmit={handleCreatorSubmit} className="mt-8 space-y-6">
              <div>
                <label htmlFor="agentName" className="block text-sm font-medium text-gray-700">
                  Agent 名称 *
                </label>
                <input
                  type="text"
                  name="agentName"
                  id="agentName"
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="例如：智能线索清洗专家"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="creatorName" className="block text-sm font-medium text-gray-700">
                    你的名字 *
                  </label>
                  <input
                    type="text"
                    name="creatorName"
                    id="creatorName"
                    required
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                
                <div>
                  <label htmlFor="creatorPhone" className="block text-sm font-medium text-gray-700">
                    手机号
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="creatorPhone"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="creatorEmail" className="block text-sm font-medium text-gray-700">
                  邮箱 *
                </label>
                <input
                  type="email"
                  name="email"
                  id="creatorEmail"
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="whatItDoes" className="block text-sm font-medium text-gray-700">
                  Agent 能做什么？ *
                </label>
                <textarea
                  name="whatItDoes"
                  id="whatItDoes"
                  rows={4}
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="用两三句话说明你的 Agent 能解决什么问题"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                    价格模式
                  </label>
                  <select
                    name="price"
                    id="price"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="一次性">一次性收费</option>
                    <option value="订阅">订阅制</option>
                    <option value="按次">按次计费</option>
                    <option value="面议">面议</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="deliveryDays" className="block text-sm font-medium text-gray-700">
                    交付周期
                  </label>
                  <select
                    name="deliveryDays"
                    id="deliveryDays"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="1-3天">1-3天</option>
                    <option value="3-5天">3-5天</option>
                    <option value="5-7天">5-7天</option>
                    <option value="7天以上">7天以上</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="creatorNotes" className="block text-sm font-medium text-gray-700">
                  补充信息
                </label>
                <textarea
                  name="notes"
                  id="creatorNotes"
                  rows={3}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="成功案例、技术特点等"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
              >
                {loading ? "提交中..." : "提交申请"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}