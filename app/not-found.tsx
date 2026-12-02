import Link from "next/link";
import { BrandMark } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-x grid min-h-[70vh] place-items-center py-20 text-center">
      <div className="max-w-md space-y-5">
        <BrandMark className="mx-auto size-12" />
        <p className="eyebrow justify-center">۴۰۴</p>
        <h1 className="text-display-m text-ink">این صفحه جابه‌جا شده یا هیچ‌وقت نبوده.</h1>
        <p className="text-[0.9rem] leading-7 text-muted">
          مسیر را چک کن یا از یکی از این‌ها شروع کن. اگر دنبال بیمه‌نامه‌ات بودی، از حساب کاربری وارد شو.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <ButtonLink href="/" variant="sun">
            صفحه اصلی
          </ButtonLink>
          <ButtonLink href="/insurance" variant="outline">
            بیمه‌ها
          </ButtonLink>
          <ButtonLink href="/account" variant="ghost">
            حساب من
          </ButtonLink>
        </div>
        <p className="text-[0.72rem] text-muted">
          یا{" "}
          <Link href="/support" className="font-bold text-sun-deep hover:underline">
            با پشتیبانی حرف بزن
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
