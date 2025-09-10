import { NextRequest, NextResponse } from "next/server";

// 模拟验证码存储（实际应该使用 Redis 或数据库）
const verificationCodes = new Map<string, { code: string; timestamp: number }>();

export async function POST(request: NextRequest) {
  try {
    const { phone } = await request.json();
    
    if (!phone || !/^1[3-9]\d{9}$/.test(phone)) {
      return NextResponse.json(
        { ok: false, error: "Invalid phone number" },
        { status: 400 }
      );
    }
    
    // 在测试环境中，验证码固定为 123456
    const code = "123456";
    
    // 存储验证码（5分钟有效）
    verificationCodes.set(phone, {
      code,
      timestamp: Date.now()
    });
    
    // 模拟发送短信
    console.log(`发送验证码 ${code} 到手机 ${phone}`);
    
    // 模拟发送延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return NextResponse.json({
      ok: true,
      data: {
        message: "验证码已发送",
        // 仅在开发环境返回验证码
        ...(process.env.NODE_ENV === "development" && { code })
      }
    });
    
  } catch (error) {
    console.error("发送验证码错误:", error);
    return NextResponse.json(
      { ok: false, error: "发送失败" },
      { status: 500 }
    );
  }
}