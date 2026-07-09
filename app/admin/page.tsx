'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { db } from '@/lib/firebase';
import {
  collection,
  query,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import OrderList from '@/components/OrderList';
import UserList from '@/components/UserList';
import { Users, FileText, BarChart3 } from 'lucide-react';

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

interface UserProfile {
  id: string;
  uid: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  createdAt: Date;
}

export default function AdminPanel() {
  const { user, userData, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'stats' | 'orders' | 'users'>(
    'stats'
  );
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }

    // Check if user is admin
    if (!loading && userData?.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    // Fetch all orders
    const ordersQuery = query(collection(db, 'orders'));
    const ordersUnsubscribe = onSnapshot(
      ordersQuery,
      (snapshot) => {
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
        ordersList.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        setOrders(ordersList);
        setDataLoading(false);
      },
      (err) => {
        console.error('[v0] Orders fetch error:', err);
        setError('Failed to fetch orders');
      }
    );

    // Fetch all users
    const usersQuery = query(collection(db, 'users'));
    const usersUnsubscribe = onSnapshot(
      usersQuery,
      (snapshot) => {
        const usersList: UserProfile[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          usersList.push({
            id: doc.id,
            uid: doc.id,
            name: data.name,
            email: data.email,
            phone: data.phone,
            role: data.role,
            createdAt: data.createdAt?.toDate(),
          });
        });
        usersList.sort((a, b) =>
          b.createdAt.getTime() - a.createdAt.getTime()
        );
        setUsers(usersList);
      },
      (err) => {
        console.error('[v0] Users fetch error:', err);
        setError('Failed to fetch users');
      }
    );

    return () => {
      ordersUnsubscribe();
      usersUnsubscribe();
    };
  }, [user, userData, loading, router]);

  const handleOrderStatusChange = async (orderId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status: newStatus,
        updatedAt: new Date(),
      });
    } catch (err) {
      console.error('[v0] Order status update error:', err);
      alert('Failed to update order status');
    }
  };

  const handleOrderDelete = async (orderId: string) => {
    if (!confirm('Are you sure you want to delete this order?')) return;

    try {
      await deleteDoc(doc(db, 'orders', orderId));
    } catch (err) {
      console.error('[v0] Order delete error:', err);
      alert('Failed to delete order');
    }
  };

  const handleUserDelete = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

    try {
      await deleteDoc(doc(db, 'users', userId));
    } catch (err) {
      console.error('[v0] User delete error:', err);
      alert('Failed to delete user');
    }
  };

  const handleUserRoleChange = async (userId: string, newRole: string) => {
    try {
      await updateDoc(doc(db, 'users', userId), {
        role: newRole,
        updatedAt: new Date(),
      });
    } catch (err) {
      console.error('[v0] User role update error:', err);
      alert('Failed to update user role');
    }
  };

  // Calculate stats
  const totalOrders = orders.length;
  const totalUsers = users.length;
  const totalRevenue = orders
    .filter((o) => o.status !== 'deleted')
    .reduce((sum, o) => sum + o.amount, 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-foreground/60">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Admin Panel
          </h1>
          <p className="text-foreground/60">Manage all orders and users</p>
        </div>

        {error && (
          <div className="bg-red-50 text-accent border border-accent/30 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab('stats')}
            className={`pb-3 px-4 font-semibold border-b-2 transition-colors ${
              activeTab === 'stats'
                ? 'border-primary text-primary'
                : 'border-transparent text-foreground/60 hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-2">
              <BarChart3 size={20} />
              Dashboard Stats
            </div>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-4 font-semibold border-b-2 transition-colors ${
              activeTab === 'orders'
                ? 'border-primary text-primary'
                : 'border-transparent text-foreground/60 hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-2">
              <FileText size={20} />
              Orders ({totalOrders})
            </div>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`pb-3 px-4 font-semibold border-b-2 transition-colors ${
              activeTab === 'users'
                ? 'border-primary text-primary'
                : 'border-transparent text-foreground/60 hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-2">
              <Users size={20} />
              Users ({totalUsers})
            </div>
          </button>
        </div>

        {/* Content */}
        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Users Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/60 text-sm font-medium">
                    Total Users
                  </p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    {totalUsers}
                  </p>
                </div>
                <Users className="w-12 h-12 text-primary/20" />
              </div>
            </div>

            {/* Total Orders Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-secondary">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/60 text-sm font-medium">
                    Total Orders
                  </p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    {totalOrders}
                  </p>
                </div>
                <FileText className="w-12 h-12 text-secondary/20" />
              </div>
            </div>

            {/* Pending Orders Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/60 text-sm font-medium">
                    Pending Orders
                  </p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    {pendingOrders}
                  </p>
                </div>
                <FileText className="w-12 h-12 text-yellow-500/20" />
              </div>
            </div>

            {/* Total Revenue Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/60 text-sm font-medium">
                    Total Revenue
                  </p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    ${totalRevenue.toFixed(2)}
                  </p>
                </div>
                <BarChart3 className="w-12 h-12 text-green-500/20" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-secondary text-white">
              <h2 className="text-xl font-bold">All Orders</h2>
            </div>
            {dataLoading ? (
              <div className="p-8 text-center text-foreground/60">
                Loading orders...
              </div>
            ) : orders.length === 0 ? (
              <div className="p-8 text-center text-foreground/60">
                No orders found
              </div>
            ) : (
              <OrderList
                orders={orders}
                isAdmin={true}
                onStatusChange={handleOrderStatusChange}
                onDelete={handleOrderDelete}
              />
            )}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-secondary text-white">
              <h2 className="text-xl font-bold">All Users</h2>
            </div>
            {dataLoading ? (
              <div className="p-8 text-center text-foreground/60">
                Loading users...
              </div>
            ) : users.length === 0 ? (
              <div className="p-8 text-center text-foreground/60">
                No users found
              </div>
            ) : (
              <UserList
                users={users}
                onDelete={handleUserDelete}
                onRoleChange={handleUserRoleChange}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
