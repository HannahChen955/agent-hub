import { NextRequest, NextResponse } from "next/server";

// 模拟发送邮件函数
async function sendEmail(data: any) {
  // 在实际环境中，这里会集成 Resend 或其他邮件服务
  console.log("发送邮件到:", process.env.EMAIL_TO || "hannahchen955@gmail.com");
  console.log("邮件内容:", data);
  
  // 模拟邮件发送延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return true;
}

// 生成工单号
function generateTicketId() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 5);
  return `TICKET-${timestamp}-${random}`.toUpperCase();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // 生成工单号
    const ticketId = generateTicketId();
    
    // 根据类型构建邮件内容
    let emailSubject = "";
    let emailBody = "";
    
    if (body.type === "buyer") {
      emailSubject = `[需求方] 新的定制需求 - ${ticketId}`;
      emailBody = `
        工单号: ${ticketId}
        类型: 需求方
        
        公司: ${body.company}
        联系人: ${body.contact.name}
        邮箱: ${body.contact.email}
        电话: ${body.contact.phone || "未提供"}
        
        问题描述:
        ${body.problem}
        
        期望交付时间: ${body.deadline || "未指定"}
        预算范围: ${body.budget || "未指定"}
        
        补充信息:
        ${body.notes || "无"}
        
        提交时间: ${new Date().toLocaleString("zh-CN")}
      `;
    } else if (body.type === "creator") {
      emailSubject = `[创作者] 新的Agent申请 - ${ticketId}`;
      emailBody = `
        工单号: ${ticketId}
        类型: 创作者
        
        Agent名称: ${body.name}
        创作者: ${body.creatorName}
        邮箱: ${body.email}
        电话: ${body.phone || "未提供"}
        
        功能描述:
        ${body.what_it_does}
        
        价格模式: ${body.price || "未指定"}
        交付周期: ${body.deliveryDays || "未指定"}
        
        补充信息:
        ${body.notes || "无"}
        
        提交时间: ${new Date().toLocaleString("zh-CN")}
      `;
    } else {
      return NextResponse.json(
        { ok: false, error: "Invalid type" },
        { status: 400 }
      );
    }
    
    // 发送邮件
    await sendEmail({
      to: process.env.EMAIL_TO || "hannahchen955@gmail.com",
      subject: emailSubject,
      text: emailBody
    });
    
    // 存储到数据库（这里简化为控制台输出）
    console.log("保存联系信息:", {
      ticketId,
      ...body,
      createdAt: new Date().toISOString()
    });
    
    return NextResponse.json({
      ok: true,
      data: {
        ticketId,
        message: "提交成功，我们会尽快与您联系"
      }
    });
    
  } catch (error) {
    console.error("处理联系表单错误:", error);
    return NextResponse.json(
      { ok: false, error: "提交失败，请稍后重试" },
      { status: 500 }
    );
  }
}