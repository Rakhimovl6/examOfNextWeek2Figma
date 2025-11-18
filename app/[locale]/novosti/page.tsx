'use client'

import React from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import { Pagination } from 'swiper/modules';
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/src/i18n/routing";
import { useParams } from "next/navigation";
import Card3 from "@/components/card3";
import img10 from '@/public/e00f1fb002ce57df6df4b557aecbca9ceb798aeb.jpg'
import img11 from '@/public/6a5891d1542c1f13419106537c2e8f6a9f21a12b.jpg'
import img12 from '@/public/029037d2c01ad8855a80a4b93dded55bc22b3714.jpg'
import img14 from '@/public/img1ofNovosti.jpg'
import Image from "next/image";


const page = () => {
  const t = useTranslations("novosti");
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useParams();
  const changeLang = (locale: string) => {
    router.replace(pathname, { locale });
  };
  return <div className="max-w-[1350px] m-auto p-[100px_0]">
    <div className="sm:p-[40px_0] p-[40px_20px] w-full">
      <div className="text-center">
        <button className="sm:text-[35px] text-3xl m-auto border-b-3 mb-3 border-[#FFA900] font-semibold">{t("1")}
        </button>
      </div>

      <div className="sm:flex-row flex flex-col-reverse items-center p-2 border border-gray-200 rounded-2xl m-[50px_0] gap-5 justify-between">
        <div className="sm:w-[50%] p-5">
          <p className="text-2xl font-semibold pb-2">{t("2")}</p>
          <p className="text-[#4B5563]">{t("3")}</p>
          <p className="p-[10px_0] text-[#4B5563]">{t("4")}</p>
          <p className="text-[#4B5563] text-[14px] ">{t("5")}</p>
          <p className='text-[#FFA900] pt-5 flex items-center gap-2'>{t("6")} <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="orange" className="size-5">
            <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
          </svg>
          </p>
        </div>
        <div>
          <Image className="rounded-2xl sm:h-[489px] mb-2" src={img14} alt='not found' />
        </div>
      </div>

      <div className="pt-5">
        <Swiper
          pagination={{
            dynamicBullets: true,
          }}
          modules={[Pagination]}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="sm:flex items-center justify-between gap-5 ">
              <Card3 img={img10} text1={t("7")} text2={t("8")} text3={t("6")} />
              <Card3 img={img11} text1={t("7")} text2={t("8")} text3={t("6")} />
              <Card3 img={img12} text1={t("7")} text2={t("8")} text3={t("6")} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="sm:flex items-center justify-between gap-5 ">
              <Card3 img={img12} text1={t("7")} text2={t("8")} text3={t("6")} />
              <Card3 img={img11} text1={t("7")} text2={t("8")} text3={t("6")} />
              <Card3 img={img10} text1={t("7")} text2={t("8")} text3={t("6")} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="sm:flex items-center justify-between gap-5 ">
              <Card3 img={img10} text1={t("7")} text2={t("8")} text3={t("6")} />
              <Card3 img={img11} text1={t("7")} text2={t("8")} text3={t("6")} />
              <Card3 img={img12} text1={t("7")} text2={t("8")} text3={t("6")} />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>


      <button className="flex m-auto mt-10 bg-[#FFA900] items-center text-white gap-2 p-[7px_20px] rounded-3xl ">
        {t("9")} <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="size-5">
          <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
        </svg>


      </button>

    </div>
  </div>;
};

export default page;
