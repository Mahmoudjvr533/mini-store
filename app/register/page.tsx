"use client";

import { useActionState } from "react";
import { registerUser } from "@/app/actions/authActions";
import Link from "next/link";
import { UserPlus, User, Mail, Lock } from "lucide-react";

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerUser, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-emerald-600 text-white p-3 rounded-xl mb-3">
            <UserPlus className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">إنشاء حساب جديد</h1>
          <p className="text-slate-500 text-sm mt-1">انضم إلينا وابدأ التسوق الآن</p>
        </div>

        {state?.error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 text-center border border-red-200">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">الاسم الكامل</label>
            <div className="relative">
              <User className="w-5 h-5 text-slate-400 absolute right-3 top-2.5" />
              <input
                type="text"
                name="name"
                required
                placeholder="أحمد محمد"
                className="w-full pr-10 pl-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-slate-400 absolute right-3 top-2.5" />
              <input
                type="email"
                name="email"
                required
                placeholder="example@mail.com"
                className="w-full pr-10 pl-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">كلمة المرور</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-slate-400 absolute right-3 top-2.5" />
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                className="w-full pr-10 pl-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            <UserPlus className="w-5 h-5" />
            {isPending ? "جاري التسجيل..." : "إنشاء حساب"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 mt-6">
          لديك حساب بالفعل؟{" "}
          <Link href="/login" className="text-emerald-600 font-semibold hover:underline">
            سجل الدخول
          </Link>
        </p>
      </div>
    </div>
  );
}
