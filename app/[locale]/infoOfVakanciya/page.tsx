'use client'
import Card4 from '@/components/card4'
import React from 'react'
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname, useRouter } from "@/src/i18n/routing";
import { useParams } from 'next/navigation';

const Page = () => {
  const t = useTranslations("vakancii");
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useParams();
  const changeLang = (locale: string) => {
    router.replace(pathname, { locale });
  };
  return (
    <div className='max-w-[1350px] m-auto p-[30px_20px] pt-[100px]'>
      <div className="sm:p-[50px_0] p-[0_20px]">
        <div className="text-center">
          <button className="text-[35px] m-auto mb-5 font-semibold">{t("37")}
          </button>
        </div>

        <div className='flex justify-center'>
          <button className="border-t-4 pl-20  border-[#FFA900] mb-10"></button>
        </div>
        <div className='flex items-center gap-3 justify-center'>
          <p className='bg-black text-white p-[4px_10px] text-[14px] rounded-md'>{t("24")}</p>
          <div className='flex items-center gap-1'>
            <p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="gray" className="size-4">
              <path fillRule="evenodd" d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" clipRule="evenodd" />
            </svg></p>
            <p className='text-[#9CA3AF] text-[14px]'>{t("4")}</p>
          </div>
        </div>

        <div className='sm:flex-row flex flex-col-reverse justify-between gap-10 sm:p-[20px_0]'>
          <div className='sm:w-[75%]'>
            <p className='font-semibold text-[20px]'>• {t("38")}</p>
            <p className='font-semibold pb-20 text-[20px]'>• {t("39")}</p>
            <p className='font-semibold text-[20px] pb-5'>{t("40")}</p>
            <p className='pb-5'>{t("41")}</p>
            <p className='pb-5'>{t("42")}</p>
            <p className='pb-5'>{t("43")}</p>
            <p className='pb-5'>{t("44")}</p>
            <p className='pb-5'>{t("45")}</p>
            <p className='pb-5'>{t("46")}</p>
            <p className='pb-5'>{t("47")}</p>
            <p className='pb-5'>{t("48")}</p>
            <p className='pb-10'>{t("49")}</p>
          </div>
          <div className='border sm:h-80 flex flex-col justify-between mt-5 sm:w-[28%] border-gray-200 rounded-3xl p-7'>
            <div>
              <p className='text-2xl font-semibold pb-3'>{t("51")}</p>
              <p className='text-[#4B5563] text-[16px] pb-3'>{t("52")}</p>
            </div>

            <button className='p-[10px_30px] w-full rounded-[30px] text-white bg-[#FFA900]'>{t("53")}</button>
          </div>
        </div>


        <div className="text-center">
          <button className="text-[35px] m-auto border-b-3 mb-3 border-[#FFA900] font-semibold">{t("50")}
          </button>
        </div>

        <div className="sm:flex items-center justify-between gap-5 p-[30px_0]">
          <Card4 text1={t("35")} text2={t("25")} text3={t("26")} text5={t("28")} />
          <Card4 text1={t("29")} text2={t("3")} text3={t("26")} text5={t("28")} />
          <Card4 text1={t("29")} text2={t("3")} text3={t("26")} text5={t("28")} />
        </div>




      </div>
    </div>
  )
}

export default Page