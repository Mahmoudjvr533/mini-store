"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// 1. إضافة منتج جديد (Create)
export async function addProduct(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const category = formData.get("category") as string;
  const image = (formData.get("image") as string) || "https://unsplash.com";

  await prisma.product.create({
    data: { title, description, price, category, image },
  });

  revalidatePath("/");
  redirect("/");
}

// 2. حذف منتج (Delete)
export async function deleteProduct(id: number) {
  await prisma.product.delete({ where: { id } });
  revalidatePath("/");
}

// 3. تعديل سعر منتج (Update)
export async function updateProductPrice(id: number, newPrice: number) {
  await prisma.product.update({
    where: { id },
    data: { price: newPrice },
  });
  revalidatePath("/");
  revalidatePath(`/product/${id}`);
}

// 4. شراء منتج وإنشاء طلب (Order)
export async function createOrder(product: { title: string; price: number }) {
  const user = await getSession();
  if (!user) {
    redirect("/login");
  }

  await prisma.order.create({
    data: {
      userId: user.id,
      total: product.price,
      items: JSON.stringify([product]),
    },
  });

  revalidatePath("/orders");
  redirect("/orders");
}
