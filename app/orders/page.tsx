export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Package, DollarSign, ShoppingBag } from "lucide-react";

export default async function OrdersPage() {
  const user = await getSession();
  if (!user) redirect("/login");

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-800">لوحة طلباتي وإحصائياتي</h1>

      {/* بطاقات الإحصائيات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm text-slate-500">إجمالي الطلبات</p>
            <p className="text-2xl font-bold text-slate-800">{orders.length}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center gap-4">
          <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl">
            <DollarSign className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm text-slate-500">إجمالي المشتريات</p>
            <p className="text-2xl font-bold text-emerald-600">${totalSpent.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* قائمة الطلبات */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 font-bold text-slate-800 flex items-center gap-2">
          <Package className="w-5 h-5 text-blue-600" />
          <span>سجل الطلبات السابقة</span>
        </div>

        {orders.length === 0 ? (
          <p className="p-8 text-center text-slate-500">لم تقم بأي عملية شراء حتى الآن.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {orders.map((order) => {
              const items = JSON.parse(order.items);
              return (
                <div key={order.id} className="p-5 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-800">طلب رقم #{order.id}</p>
                    <p className="text-sm text-slate-500">
                      المنتج: {items[0]?.title} — بتاريخ{" "}
                      {new Date(order.createdAt).toLocaleDateString("ar-EG")}
                    </p>
                  </div>
                  <span className="font-bold text-emerald-600 text-lg">${order.total}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
