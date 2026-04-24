import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, company, email, phone, message } = body;

    // Validate minimal requirements
    if (!name || !company || !email || !phone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // In a real application, you would save this to a database (Prisma/MongoDB)
    // or send it to a CRM (Salesforce/HubSpot) or Email service (Resend/SendGrid)
    
    // For this clone, we'll just log it and return success
    console.log("New Lead Capture:", {
      name,
      company,
      email,
      phone,
      message,
      timestamp: new Date().toISOString()
    });

    // Simulate network delay to show loading state on frontend
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json(
      { success: true, message: "Lead captured successfully!" },
      { status: 200 }
    );
    
  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
