import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const orgId = searchParams.get('orgId');

    if (!orgId) return NextResponse.json({ error: 'Org ID required' }, { status: 400 });

    const logs = await prisma.visitLog.findMany({
      where: { organizationId: orgId },
      include: {
        visitor: true
      },
      orderBy: { checkInTime: 'desc' }
    });

    return NextResponse.json(logs);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch visitors' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { logId, status } = await req.json();
    
    const update = await prisma.visitLog.update({
      where: { id: logId },
      data: { 
        status, 
        checkOutTime: status === 'COMPLETED' ? new Date() : undefined 
      }
    });

    return NextResponse.json({ success: true, update });
  } catch(error) {
    return NextResponse.json({ error: 'Failed to update status' }, { status: 500 });
  }
}
