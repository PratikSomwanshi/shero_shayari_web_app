import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const shayaris = await prisma.shayari.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(shayaris);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch shayaris' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { content, translation, author } = body;

    if (!content || !author) {
      return NextResponse.json({ error: 'Content and author are required' }, { status: 400 });
    }

    const shayari = await prisma.shayari.create({
      data: {
        content,
        translation,
        author,
      },
    });

    return NextResponse.json(shayari, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create shayari' }, { status: 500 });
  }
}