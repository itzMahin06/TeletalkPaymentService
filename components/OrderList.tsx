'use client';

import { Download, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { storage } from '@/lib/firebase';
import { ref, getBytes } from 'firebase/storage';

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

interface OrderListProps {
  orders: Order[];
  isAdmin: boolean;
  onStatusChange?: (orderId: string, newStatus: string) => void;
  onDelete?: (orderId: string) => void;
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'pending':
      return (
        <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
          <Clock size={14} /> Pending
        </span>
      );
    case 'confirmed':
      return (
        <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
          <CheckCircle size={14} /> Confirmed
        </span>
      );
    case 'completed':
      return (
        <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
          <CheckCircle size={14} /> Completed
        </span>
      );
    case 'deleted':
      return (
        <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
          <AlertCircle size={14} /> Deleted
        </span>
      );
    default:
      return <span>{status}</span>;
  }
};

const downloadPDF = async (pdfUrl: string, pdfName: string) => {
  try {
    const fileRef = ref(storage, pdfUrl);
    const bytes = await getBytes(fileRef);
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = pdfName || 'document.pdf';
    document.body.appendChild(link);
    link.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(link);
  } catch (error) {
    console.error('[v0] PDF download error:', error);
    alert('Failed to download PDF');
  }
};

export default function OrderList({
  orders,
  isAdmin,
  onStatusChange,
  onDelete,
}: OrderListProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-border">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Order #
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Description
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Amount
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Status
            </th>
            {isAdmin && (
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                Actions
              </th>
            )}
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Created
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Files
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {orders.map((order) => (
            <tr
              key={order.id}
              className="hover:bg-gray-50 transition-colors"
            >
              <td className="px-6 py-4 text-sm font-medium text-foreground">
                {order.orderNumber}
              </td>
              <td className="px-6 py-4 text-sm text-foreground">
                {order.description}
              </td>
              <td className="px-6 py-4 text-sm font-medium text-foreground">
                ${order.amount.toFixed(2)}
              </td>
              <td className="px-6 py-4 text-sm">
                {isAdmin ? (
                  <select
                    value={order.status}
                    onChange={(e) =>
                      onStatusChange?.(order.id, e.target.value)
                    }
                    className="px-3 py-1 border border-border rounded text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="deleted">Deleted</option>
                  </select>
                ) : (
                  getStatusBadge(order.status)
                )}
              </td>
              {isAdmin && (
                <td className="px-6 py-4 text-sm">
                  <button
                    onClick={() => onDelete?.(order.id)}
                    className="text-red-600 hover:text-red-800 font-medium flex items-center gap-1 transition-colors"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </td>
              )}
              <td className="px-6 py-4 text-sm text-foreground/60">
                {order.createdAt?.toLocaleDateString()}
              </td>
              <td className="px-6 py-4 text-sm">
                {order.pdfUrl && order.pdfName ? (
                  <button
                    onClick={() =>
                      downloadPDF(order.pdfUrl!, order.pdfName!)
                    }
                    className="text-primary hover:text-accent font-medium flex items-center gap-1 transition-colors"
                  >
                    <Download size={16} />
                    Download
                  </button>
                ) : (
                  <span className="text-foreground/40">No files</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
