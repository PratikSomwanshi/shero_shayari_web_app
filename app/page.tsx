import ShayariApp from '@/components/ShayariApp';
import prisma from '@/lib/prisma';

export const revalidate = 0; // Disable cache for simple dynamic fetching

export default async function Home() {
  const shayaris = await prisma.shayari.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return <ShayariApp initialShayaris={shayaris} />;
}