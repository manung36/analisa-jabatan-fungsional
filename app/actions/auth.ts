"use server";

import { encrypt } from "@/lib/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(prevState: any, formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  const adminUser = process.env.ADMIN_USERNAME || "admin";
  const adminPass = process.env.ADMIN_PASSWORD || "admin";

  if (username === adminUser && password === adminPass) {
    // Create the session
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    const session = await encrypt({ user: { username, role: "admin" }, expires });

    // Set the cookie
    (await cookies()).set("session", session, { 
      expires, 
      httpOnly: true, 
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    // We can't return redirect inside try/catch easily in some patterns, 
    // but here we are just returning success state or redirecting.
  } else {
    return {
      error: "Username atau password salah",
    };
  }

  redirect("/");
}

export async function logoutAction() {
  (await cookies()).delete("session");
  redirect("/login");
}
