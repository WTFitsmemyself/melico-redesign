import type { Metadata } from "next";
import { AccountView } from "@/components/account/account-view";

export const metadata: Metadata = {
  title: "حساب من",
  description: "ورود با موبایل و کد یک‌بارمصرف؛ بیمه‌نامه‌ها، یادآور تمدید و سبد سرمایه‌گذاری در یک صفحه.",
};

export default function AccountPage() {
  return <AccountView />;
}
