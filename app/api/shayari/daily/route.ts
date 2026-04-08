import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const shayaris = await prisma.shayari.findMany();
    
    if (shayaris.length === 0) {
      return NextResponse.json({ error: 'No shayaris available' }, { status: 404 });
    }

    // Use current date to determine index
    const now = new Date();
    // Use year, month, day to ensure it changes only once a day
    const dateString = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
    
    // Simple hash function for the date string to get a stable pseudo-random index
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
      hash = (hash << 5) - hash + dateString.charCodeAt(i);
      hash |= 0; // Convert to 32bit integer
    }
    
    const index = Math.abs(hash) % shayaris.length;
    const dailyShayari = shayaris[index];

    return NextResponse.json(dailyShayari);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch daily shayari' }, { status: 500 });
  }
}