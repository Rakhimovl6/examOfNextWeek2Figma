"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import img4 from '@/public/footerImg.png'
import img5 from '@/public/footerImg2.png'

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="m-auto sm:p-[0px_100px] p-[10px_20px]">
      <div className="sm:flex p-[60px_0] border-b-2 border-gray-200 items-center justify-between">
        <div>
          <Image className="w-[200px] m-auto sm:m-0" src={img4} alt="logo" />
        </div>

        <div className="sm:flex grid grid-cols-1 text-center pt-5 sm:pt-0 gap-4">
          <Link href="/">{t("1")}</Link>
          <Link href="/novosti">{t("2")}</Link>
          <Link href="/vakansii">{t("3")}</Link>
        </div>

        <div>
          <Image className="w-20 m-auto sm:pt-0 sm:m-0 pt-5" src={img5} alt="social" />
        </div>
      </div>

      <div className="p-[30px_0] text-center">
        <p className="text-[16px] w-50 m-auto sm:w-full sm:m-0 text-[#9CA3AF]">
          {t("4")}
        </p>
      </div>
    </footer>
  );
}
