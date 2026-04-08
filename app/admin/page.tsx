import prisma from '@/lib/prisma';
import AddShayariForm from './components/AddShayariForm';
import ShayariListItem from './components/ShayariListItem';

export const revalidate = 0;

export default async function AdminPage() {
  const shayaris = await prisma.shayari.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <AddShayariForm />
      </div>
      
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">All Shayaris ({shayaris.length})</h2>
          </div>
          
          <div className="divide-y divide-gray-100 max-h-[800px] overflow-y-auto">
            {shayaris.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No shayaris found. Add one to get started!</div>
            ) : (
              shayaris.map((shayari) => (
                <ShayariListItem key={shayari.id} shayari={shayari} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}