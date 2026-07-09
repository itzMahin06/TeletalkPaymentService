'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { db } from '@/lib/firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import OrderList from '@/components/OrderList';
import { FileUp, Plus } from 'lucide-react';
import Link from 'next/link';

interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  description: string;
  amount: number;
  status: 'pending' | 'confirmed' | 'completed' | 'deleted';
  pdfUrl?: string;
  pdfName?: string;
  createdAt: Date;
  updatedAt: Date;
}

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      // Subscribe to user's orders
      const q = query(
        collection(db, 'orders'),
        where('userId', '==', user.uid)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const ordersList: Order[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          ordersList.push({
            id: doc.id,
            userId: data.userId,
            orderNumber: data.orderNumber,
            description: data.description,
            amount: data.amount,
            status: data.status,
            pdfUrl: data.pdfUrl,
            pdfName: data.pdfName,
            createdAt: data.createdAt?.toDate(),
            updatedAt: data.updatedAt?.toDate(),
          });
        });
        // Sort by creation date, newest first
        ordersList.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        setOrders(ordersList);
        setLoadingOrders(false);
      });

      return () => unsubscribe();
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-foreground/60">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-foreground/60">Manage your orders and uploads</p>
        </div>

        {/* Actions */}
        <div className="mb-8">
          <Link
            href="/orders/create"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent transition-colors"
          >
            <Plus size={20} />
            Create New Order
          </Link>
        </div>

        {/* Orders Section */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-secondary text-white">
            <div className="flex items-center gap-2">
              <FileUp size={24} />
              <h2 className="text-2xl font-bold">Your Orders</h2>
            </div>
          </div>

          {loadingOrders ? (
            <div className="p-8 text-center text-foreground/60">
              Loading orders...
            </div>
          ) : orders.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-foreground/60 mb-4">No orders yet</p>
              <Link
                href="/orders/create"
                className="text-primary font-semibold hover:text-accent"
              >
                Create your first order
              </Link>
            </div>
          ) : (
            <OrderList orders={orders} isAdmin={false} />
          )}
        </div>
      </div>
    </div>
  );
}
