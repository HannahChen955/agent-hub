import { NextRequest, NextResponse } from "next/server";

// 模拟用户数据存储
const users = new Map<string, { phone: string; role: string; createdAt: Date }>();

export async function POST(request: NextRequest) {
  try {
    const { phone, code, role, isRegister } = await request.json();
    
    // 验证手机号格式
    if (!phone || !/^1[3-9]\d{9}$/.test(phone)) {
      return NextResponse.json(
        { ok: false, error: "Invalid phone number" },
        { status: 400 }
      );
    }
    
    // 在测试环境中，验证码固定为 123456
    if (code !== "123456") {
      return NextResponse.json(
        { ok: false, error: "验证码错误" },
        { status: 400 }
      );
    }
    
    // 处理注册
    if (isRegister) {
      if (users.has(phone)) {
        return NextResponse.json(
          { ok: false, error: "该手机号已注册" },
          { status: 400 }
        );
      }
      
      users.set(phone, {
        phone,
        role: role || "buyer",
        createdAt: new Date()
      });
      
      console.log(`新用户注册: ${phone}, 角色: ${role || "buyer"}`);
    } else {
      // 处理登录
      if (!users.has(phone)) {
        // 自动注册新用户
        users.set(phone, {
          phone,
          role: "buyer",
          createdAt: new Date()
        });
      }
    }
    
    const user = users.get(phone);
    
    // 生成模拟 token（实际应该使用 JWT）
    const token = Buffer.from(JSON.stringify({
      phone,
      role: user?.role,
      timestamp: Date.now()
    })).toString("base64");
    
    return NextResponse.json({
      ok: true,
      data: {
        user: {
          phone,
          role: user?.role
        },
        token
      }
    });
    
  } catch (error) {
    console.error("验证错误:", error);
    return NextResponse.json(
      { ok: false, error: "验证失败" },
      { status: 500 }
    );
  }
}