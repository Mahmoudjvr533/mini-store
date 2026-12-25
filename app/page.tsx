
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { deleteProduct, createOrder } from "@/app/actions/storeActions";
import Link from "next/link";
import { Search, Trash2, ShoppingCart, Eye, Tag } from "lucide-react";

export default async function HomePage({
  searchParams,
  
}: {
  searchParams: Promise<{ q?: string; cat?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || "";
  const category = params.cat || "";

  const products = await prisma.product.findMany({
    where: {
      title: { contains: query, mode: "insensitive" },
      ...(category ? { category } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  const categories = ["إلكترونيات", "ملابس", "كتب", "إكسسوارات"];

  return (
    <div className="space-y-8">
      {/* قسم الترحيب والبحث */}
      <div className="bg-gradient-to-l from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-md">
        <h1 className="text-3xl font-bold mb-2">اكتشف أحدث المنتجات</h1>
        <p className="text-blue-100 mb-6">تسوق بسهولة وأمان مع أسرع خدمة توصيل</p>

        <form method="GET" className="flex flex-col sm:flex-row gap-3 max-w-xl">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute right-3 top-3" />
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="ابحث عن اسم المنتج..."
              className="w-full pr-10 pl-4 py-2.5 rounded-xl text-slate-800 bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-2.5 rounded-xl transition"
          >
            بحث
          </button>
        </form>
      </div>

      {/* أزرار الفلترة حسب القسم */}
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/"
          className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
            !category ? "bg-blue-600 text-white" : "bg-white text-slate-600 border hover:bg-slate-100"
          }`}
        >
          الكل
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat}
            href={`/?cat=${cat}`}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
              category === cat ? "bg-blue-600 text-white" : "bg-white text-slate-600 border hover:bg-slate-100"
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>

      {/* شبكة عرض المنتجات */}
      {products.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <p className="text-slate-500 text-lg mb-4">لا توجد منتجات معروضة حالياً.</p>
          <Link
            href="/add-product"
            className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-700"
          >
            أضف أول منتج الآن
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-cover bg-slate-100"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md mb-2">
                    <Tag className="w-3 h-3" />
                    {product.category}
                  </span>
                  <h2 className="text-lg font-bold text-slate-800 mb-1">{product.title}</h2>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4">{product.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xl font-bold text-emerald-600">${product.price}</span>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/product/${product.id}`}
                      title="التفاصيل"
                      className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
                    >
                      <Eye className="w-5 h-5" />
                    </Link>

                    <form
                      action={async () => {
                        "use server";
                        await createOrder({ title: product.title, price: product.price });
                      }}
                    >
                      <button
                        type="submit"
                        title="شراء الآن"
                        className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-3 py-2 rounded-lg transition"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>شراء</span>
                      </button>
                    </form>

                    <form
                      action={async () => {
                        "use server";
                        await deleteProduct(product.id);
                      }}
                    >
                      <button
                        type="submit"
                        title="حذف المنتج"
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
