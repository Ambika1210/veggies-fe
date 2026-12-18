import { X, ClipboardCheck, Truck, CreditCard } from 'lucide-react';

const OrderDetailDrawer = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="w-full max-w-md bg-[#F8FAFC] h-full shadow-xl flex flex-col justify-between">
        <div className="px-5 py-4 bg-white border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">Order Details</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {/* Status & Payment */}
          <div className="space-y-2.5 text-xs border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-500">
                <ClipboardCheck className="w-4 h-4 text-[#15803D]" />
                Order Status
              </span>
              <span className="font-bold text-[#15803D]">{order.order_status || 'PENDING'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-500">
                <Truck className="w-4 h-4 text-amber-600" />
                Delivery Status
              </span>
              <span className="font-bold text-amber-700">
                {order.delivery_status || 'PENDING'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-500">
                <CreditCard className="w-4 h-4 text-slate-600" />
                Payment Mode
              </span>
              <span className="font-bold text-[#0F172A]">{order.payment_method || 'COD'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-500">
                <CreditCard className="w-4 h-4 text-slate-600" />
                Payment Status
              </span>
              <span className="font-bold text-[#0F172A]">{order.payment_status || 'PENDING'}</span>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
            <h4 className="font-bold text-[#0F172A] uppercase tracking-wider mb-1.5">
              Delivery Details
            </h4>
            {order.customer_name && (
              <p className="text-slate-700">
                <span className="font-semibold">Customer:</span> {order.customer_name}
              </p>
            )}
            {order.customer_phone && (
              <p className="text-slate-700">
                <span className="font-semibold">Phone:</span> {order.customer_phone}
              </p>
            )}
            {order.address_line && (
              <p className="text-slate-700">
                <span className="font-semibold">Address:</span> {order.address_line}
                {order.city ? `, ${order.city}` : ''}
                {order.pincode ? ` - ${order.pincode}` : ''}
              </p>
            )}
          </div>

          {/* Items */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Order Items
            </h4>
            <div className="divide-y divide-slate-100">
              {(order.items || []).map((item) => (
                <div key={item.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    {item.product_image ? (
                      <img
                        src={item.product_image}
                        alt={item.product_name}
                        className="w-8 h-8 rounded object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <span className="w-8 h-8 rounded bg-[#F0FDF4] text-[#15803D] font-bold flex items-center justify-center shrink-0">
                        {item.product_name?.charAt(0)?.toUpperCase() || 'P'}
                      </span>
                    )}
                    <span className="font-semibold text-[#0F172A] truncate">
                      {item.product_name}
                    </span>
                  </div>
                  <span className="text-slate-500 shrink-0">×{item.quantity}</span>
                  <span className="text-slate-500 shrink-0">₹{Number(item.price).toFixed(2)}</span>
                  <span className="font-semibold text-[#0F172A] shrink-0">
                    ₹{(Number(item.price) * Number(item.quantity)).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 border-t border-slate-200 flex items-center justify-between bg-white">
          <span className="text-sm font-medium text-slate-600">Total Amount</span>
          <span className="text-lg font-bold text-[#15803D]">
            ₹{Number(order.total_amount || 0).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailDrawer;
