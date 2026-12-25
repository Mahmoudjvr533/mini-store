export const dynamic = "force-dynamic";
import { addProduct } from "@/app/actions/storeActions";

import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { PlusCircle } from "lucide-react";

export default async function AddProductPage() {
  const user = await getSession();
  if (!user) redirect("/login");

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center gap-2 text-blue-600 mb-6">
        <PlusCircle className="w-6 h-6" />
        <h1 className="text-2xl font-bold text-slate-800">إضافة منتج جديد</h1>
      </div>

      <form action={addProduct} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">اسم المنتج</label>
          <input
            type="text"
            name="title"
            required
            placeholder="مثال: سماعات لاسلكية احترافية"
            className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">السعر ($)</label>
            <input
              type="number"
              step="0.01"
              name="price"
              required
              placeholder="49.99"
              className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">القسم</label>
            <select
              name="category"
              className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="إلكترونيات">إلكترونيات</option>
              <option value="ملابس">ملابس</option>
              <option value="كتب">كتب</option>
              <option value="إكسسوارات">إكسسوارات</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">رابط الصورة (URL)</label>
          <input
            type="url"
            name="image"
            placeholder="https://unsplash.com..."
            className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">وصف المنتج</label>
          <textarea
            name="description"
            rows={3}
            required
            placeholder="اكتب وصفاً مختصراً لمواصفات المنتج..."
            className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition"
        >
          حفظ ونشر المنتج
        </button>
      </form>
    </div>
  );
}
