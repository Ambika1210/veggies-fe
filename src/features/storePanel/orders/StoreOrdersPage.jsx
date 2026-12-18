import React from 'react';
import { Eye, AlertCircle } from 'lucide-react';
import { useStoreOrders } from './hooks/useStoreOrders';
import OrderDetailDrawer from './components/OrderDetailDrawer';

const StoreOrdersPage = () => {
  const {
    orders,
    loading,
    error,
    selectedOrder,
    detailLoading,
    viewOrderDetail,
    closeOrderDetail,
  } = useStoreOrders();

  return (
    <>
      <div className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-[#0F172A]">Store Orders</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            View incoming store orders and inspect order details.
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-500 uppercase">
                  <th className="py-3.5 px-4">#</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Payment Mode</th>
                  <th className="py-3.5 px-4">Payment Status</th>
                  <th className="py-3.5 px-4">Order Status</th>
                  <th className="py-3.5 px-4">Delivery Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-slate-500">
                      Loading orders...
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-slate-500">
                      No orders found for this store.
                    </td>
                  </tr>
                ) : (
                  orders.map((order, index) => (
                    <tr key={order.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-3.5 px-4 font-medium text-xs text-slate-700">
                        #{index + 1}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500">
                        {order.created_at
                          ? new Date(order.created_at).toLocaleDateString()
                          : '-'}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#0F172A]">
                        ₹{Number(order.total_amount || 0).toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-700 font-medium">
                          {order.payment_method || 'COD'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-700 font-medium">
                          {order.payment_status || 'PENDING'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <span className="px-2.5 py-1 rounded-md bg-[#F0FDF4] text-[#15803D] font-medium">
                          {order.order_status || 'PENDING'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 font-medium">
                          {order.delivery_status || 'PENDING'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => viewOrderDetail(order.id)}
                          disabled={detailLoading}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#15803D] bg-[#F0FDF4] hover:bg-emerald-100 transition cursor-pointer disabled:opacity-50"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <OrderDetailDrawer order={selectedOrder} onClose={closeOrderDetail} />
    </>
  );
};

export default StoreOrdersPage;
