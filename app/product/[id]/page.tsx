 export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { createOrder, updateProductPrice } from "@/app/actions/storeActions";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ShoppingCart, Edit3 } from "lucide-react";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
  });

  if (!product) notFound();

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-80 md:h-full object-cover bg-slate-100"
        />

        <div className="p-8 flex flex-col justify-between space-y-6">
          <div>
            <Link href="/" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline mb-4">
              <ArrowRight className="w-4 h-4" />
              <span>العودة للمتجر</span>
            </Link>

            <span className="block text-xs font-bold text-blue-600 bg-blue-50 w-fit px-3 py-1 rounded-full mb-2">
              {product.category}
            </span>
            <h1 className="text-2xl font-bold text-slate-800 mb-3">{product.title}</h1>
            <p className="text-slate-600 leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="text-3xl font-bold text-emerald-600">${product.price}</div>

            {/* زر الشراء */}
            <form
              action={async () => {
                "use server";
                await createOrder({ title: product.title, price: product.price });
              }}
            >
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>شراء المنتج الآن</span>
              </button>
            </form>

            {/* نموذج تعديل السعر (Update) */}
            <form
              action={async (formData: FormData) => {
                "use server";
                const newPrice = parseFloat(formData.get("newPrice") as string);
                if (!isNaN(newPrice)) {
                  await updateProductPrice(product.id, newPrice);
                }
              }}
              className="flex gap-2 pt-2"
            >
              <input
                type="number"
                step="0.01"
                name="newPrice"
                placeholder="سعر جديد..."
                required
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <button
                type="submit"
                className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold px-4 py-2 rounded-lg transition"
              >
                <Edit3 className="w-4 h-4" />
                <span>تحديث السعر</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
