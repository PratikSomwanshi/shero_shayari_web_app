import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.shayari.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete shayari' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { content, translation, author } = body;

    if (!content || !author) {
      return NextResponse.json({ error: 'Content and author are required' }, { status: 400 });
    }

    const updatedShayari = await prisma.shayari.update({
      where: { id },
      data: { content, translation, author },
    });

    return NextResponse.json(updatedShayari);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update shayari' }, { status: 500 });
  }
}