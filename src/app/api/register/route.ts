import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const { name, type } = await req.json();

    if (!name || !type) {
      return NextResponse.json({ error: 'Name and Type are required' }, { status: 400 });
    }

    const org = await prisma.organization.create({
      data: {
        name,
        type // "HOSPITAL", "COLLEGE", "CORPORATE"
      }
    });

    return NextResponse.json({ success: true, orgId: org.id });
  } catch (error) {
    console.error("Register Error:", error);
    return NextResponse.json({ error: 'Failed to register organization' }, { status: 500 });
  }
}
