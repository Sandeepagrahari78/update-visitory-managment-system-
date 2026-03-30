import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { orgId, name, phone, companyName, ...dynamicFields } = data;

    // Create Visitor (or find if they exist, but simple create for SaaS phase 1)
    const visitor = await prisma.visitor.create({
      data: {
        name,
        phone,
        companyName,
        organizationId: orgId
      }
    });

    // Extract dynamic fields correctly to match schema
    const logData = {
      visitorId: visitor.id,
      organizationId: orgId,
      purpose: dynamicFields.purpose || 'Visiting',
      hostName: dynamicFields.hostName || null,
      department: dynamicFields.department || null,
      patientWard: dynamicFields.patientWard || null,
    };

    const visitLog = await prisma.visitLog.create({
      data: logData
    });

    return NextResponse.json({ success: true, visitLog });
  } catch (error) {
    console.error("Checkin Error:", error);
    return NextResponse.json({ error: 'Failed to process check-in' }, { status: 500 });
  }
}
