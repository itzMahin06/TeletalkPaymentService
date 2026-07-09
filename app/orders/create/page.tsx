'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { FileUp, DollarSign, FileText } from 'lucide-react';

export default function CreateOrder() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    orderNumber: '',
    description: '',
    amount: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-foreground/60">Loading...</div>
      </div>
    );
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        setError('Only PDF files are allowed');
        return;
      }
      if (selectedFile.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }
      setFile(selectedFile);
      setPreview(selectedFile.name);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setUploading(true);

    try {
      if (!formData.orderNumber || !formData.description || !formData.amount) {
        setError('All fields are required');
        setUploading(false);
        return;
      }

      let pdfUrl = '';
      let pdfName = '';

      // Upload PDF if provided
      if (file) {
        const timestamp = Date.now();
        const storageRef = ref(
          storage,
          `orders/${user.uid}/${timestamp}_${file.name}`
        );
        await uploadBytes(storageRef, file);
        pdfUrl = `orders/${user.uid}/${timestamp}_${file.name}`;
        pdfName = file.name;
      }

      // Create order in Firestore
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        orderNumber: formData.orderNumber,
        description: formData.description,
        amount: parseFloat(formData.amount),
        status: 'pending',
        pdfUrl: pdfUrl || null,
        pdfName: pdfName || null,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      router.push('/dashboard');
    } catch (err: any) {
      console.error('[v0] Order creation error:', err);
      setError('Failed to create order: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Create New Order
          </h1>
          <p className="text-foreground/60">Fill in the details below</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-accent border border-accent/30 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Order Number */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Order Number
              </label>
              <input
                type="text"
                name="orderNumber"
                value={formData.orderNumber}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                placeholder="ORD-001"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none"
                placeholder="Enter order details..."
              />
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <div className="flex items-center gap-2">
                  <DollarSign size={18} />
                  Amount
                </div>
              </label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                placeholder="0.00"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <div className="flex items-center gap-2">
                  <FileText size={18} />
                  Upload PDF (Optional)
                </div>
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="pdf-upload"
                />
                <label
                  htmlFor="pdf-upload"
                  className="flex items-center justify-center w-full border-2 border-dashed border-border rounded-lg p-6 cursor-pointer hover:border-primary transition-colors"
                >
                  <div className="text-center">
                    <FileUp className="mx-auto mb-2 text-foreground/40" size={32} />
                    <p className="text-sm font-medium text-foreground">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-foreground/40">
                      PDF files up to 10MB
                    </p>
                  </div>
                </label>
              </div>
              {preview && (
                <p className="text-sm text-green-600 mt-2 flex items-center gap-2">
                  ✓ {preview}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={uploading}
              className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {uploading ? 'Creating Order...' : 'Create Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
