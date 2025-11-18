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

const Page = () => {
    const t = useTranslations("novosti");
    const router = useRouter();
    const pathname = usePathname();
    const { locale } = useParams();
    const changeLang = (locale: string) => {
        router.replace(pathname, { locale });
    };
    return (
        <div className="max-w-[1350px] m-auto p-[100px_0]">
            <div className="sm:p-[40px_0] p-[40px_20px] w-full">


                <div className=" w-full">
                    <Image className="w-full m-auto sm:h-[600px] rounded-2xl" src={img14} alt='not found' />
                    <p className="font-semibold text-3xl text-center p-[20px_0]">{t("10")}</p>
                    <div className="flex justify-center p-[20px_0]">
                        <button className="text-[14px] font-semibold text-[#9CA3AF] pt-10 border-t-3 border-[#FFA900]">01.01. 2023 г.</button>

                    </div>

                    <p className="text-2xl font-semibold pb-5">{t("11")}</p>
                    <p>{t("12")}
                    </p>
                    <p className="font-semibold p-[20px_0]">{t("13")}
                    </p>
                    <p>{t("14")}</p>
                    <p className="pt-10 text-2xl font-semibold">{t("15")}</p>
                    <p className="font-semibold pt-3">{t("16")}</p>
                    <p className="font-semibold text-2xl pt-10">{t("17")}</p>
                    <p className="font-semibold pt-5">1. {t("18")}</p>
                    <p className="font-semibold pt-2">2. {t("19")}</p>
                    <p className="font-semibold pt-2">3. {t("20")}</p>
                    <p className="pt-5 pb-20">{t("21")}</p>
                </div>


                <div className="text-center">
                    <button className="sm:text-[35px] text-3xl m-auto border-b-3 mb-3 border-[#FFA900] font-semibold">{t("22")}
                    </button>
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
        </div>
    )
}

export default Page