import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const { orgId, phone } = await req.json();

    if (!orgId || !phone) {
      return NextResponse.json({ error: 'Organization ID and Phone number are required' }, { status: 400 });
    }

    // Find active visit log for this phone in this org
    const activeVisit = await prisma.visitLog.findFirst({
      where: {
        organizationId: orgId,
        status: 'ACTIVE',
        visitor: {
          phone: phone
        }
      },
      include: { visitor: true }
    });

    if (!activeVisit) {
      return NextResponse.json({ error: 'No active check-in found for this phone number' }, { status: 404 });
    }

    // Check out
    await prisma.visitLog.update({
      where: { id: activeVisit.id },
      data: {
        status: 'COMPLETED',
        checkOutTime: new Date()
      }
    });

    return NextResponse.json({ success: true, visitorName: activeVisit.visitor.name });
  } catch (error) {
    console.error("Checkout Error:", error);
    return NextResponse.json({ error: 'Failed to process check-out' }, { status: 500 });
  }
}
