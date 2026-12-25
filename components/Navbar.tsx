import Link from "next/link";
import { getSession } from "@/lib/auth";
import { logoutUser } from "@/app/actions/authActions";
import { ShoppingBag, PlusCircle, Package, LogOut, LogIn } from "lucide-react";

export default async function Navbar() {
  const user = await getSession();

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* شعار المتجر */}
        <Link href="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl">
          <ShoppingBag className="w-6 h-6" />
          <span>متجري</span>
        </Link>

        {/* روابط التنقل */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link
                href="/add-product"
                className="flex items-center gap-1.5 text-sm font-semibold bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition"
              >
                <PlusCircle className="w-4 h-4" />
                <span>إضافة منتج</span>
              </Link>

              <Link
                href="/orders"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-blue-600 transition"
              >
                <Package className="w-4 h-4" />
                <span>طلباتي</span>
              </Link>

              <span className="text-sm text-slate-500 hidden sm:inline">
                مرحباً، <strong className="text-slate-800">{user.name}</strong>
              </span>

              <form action={logoutUser}>
                <button
                  type="submit"
                  className="flex items-center gap-1 text-sm text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>خروج</span>
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-1.5 text-sm font-semibold bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <LogIn className="w-4 h-4" />
              <span>تسجيل الدخول</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
