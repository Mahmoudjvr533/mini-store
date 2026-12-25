"use server";

import { prisma } from "@/lib/prisma";
import { createSession, deleteSession } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function registerUser(prevState: any, formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { error: "يرجى تعبئة جميع الحقول" };
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return { error: "البريد الإلكتروني مستخدم بالفعل" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword },
  });

  await createSession({ id: user.id, name: user.name, email: user.email });
  redirect("/");
}

export async function loginUser(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "يرجى إدخال البريد الإلكتروني وكلمة المرور" };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { error: "بيانات الدخول غير صحيحة" };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return { error: "بيانات الدخول غير صحيحة" };
  }

  await createSession({ id: user.id, name: user.name, email: user.email });
  redirect("/");
}

export async function logoutUser() {
  await deleteSession();
  redirect("/login");
}
