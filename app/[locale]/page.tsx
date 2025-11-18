"use client";
import Mybutton from "@/components/Mybutton";
import React, { Suspense } from "react";
import Loading from "./loading";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname, useRouter } from "@/src/i18n/routing";
import { useParams } from "next/navigation";
import img2 from '@/public/bg.jpg'
import Image from "next/image";
import img3 from '@/public/swipe.png'
import img4 from '@/public/img.jpg'
import img5 from '@/public/img5.jpg'
import img6 from '@/public/img6.jpg'
import img7 from '@/public/map-base-2.png'
import img8 from '@/public/Group 2 (1).png'
import img9 from '@/public/Frame 1261154817.png'
import img10 from '@/public/e00f1fb002ce57df6df4b557aecbca9ceb798aeb.jpg'
import img11 from '@/public/6a5891d1542c1f13419106537c2e8f6a9f21a12b.jpg'
import img12 from '@/public/029037d2c01ad8855a80a4b93dded55bc22b3714.jpg'
import img13 from '@/public/Frame 1261154859.png'
import { url } from "inspector";
import Card1 from "@/components/card1";
import Card2 from "@/components/card2";
import Card3 from "@/components/card3";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import { Pagination } from 'swiper/modules';
import Card4 from "@/components/card4";


const Page = () => {
  const t = useTranslations("HomePage");
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useParams();
  const changeLang = (locale: string) => {
    router.replace(pathname, { locale });
  };
  return (

    <Suspense fallback={<Loading />}>


      <div
        className="relative sm:m-auto m-5 p-5 sm:p-0 sm:mt-30 max-w-[1450px] sm:flex items-center justify-center h-[640px] bg-cover bg-center rounded-2xl"
        style={{ backgroundImage: `url(${img2.src})` }}
      >
        <div className="absolute inset-0 bg-black/60 rounded-2xl"></div>

        <div className="relative z-10">
          <div className="text-center">
            <p className="sm:text-[60px] text-3xl text-white font-bold">{t("1")}</p>
            <p className="sm:text-[22px] text-[#F9FAFB]">{t("2")}</p>

            <div className="text-center pt-5">
              <button className="p-[7px_20px] mr-5  mb-2 sm:mb-0 rounded-[30px] text-white bg-[#FFA900]">
                {t("3")}
              </button>
              <button className="p-[7px_20px] rounded-[30px] text-[#FFA900] border-2 border-[#FFA900]">
                {t("4")}
              </button>
            </div>
          </div>

          <div className="sm:flex gap-20 pt-30 sm:items-center text-center sm:text-start">
            <div className="sm:flex items-center gap-5">
              <p className="text-[50px] text-white font-semibold">9500</p>
              <div className="text-[#9CA3AF]">
                <p>{t("5")}</p>
                <p className="text-[14px]">{t("6")}</p>
              </div>
            </div>

            <div className="sm:flex items-center gap-5">
              <p className="text-[50px] text-white font-semibold">8250</p>
              <div className="text-[#9CA3AF]">
                <p>{t("7")}</p>
                <p className="text-[14px]">{t("8")}</p>
              </div>
            </div>
          </div>

          <Image className="w-[70px] m-auto pt-10" src={img3} alt="not found" />
        </div>
      </div>


      <div className="max-w-[1350px] m-auto ">


        <div className="sm:p-[20px_0] p-5">
          <div className="text-center">
            <button className="sm:text-[40px] text-3xl border-b-3 mb-3 border-[#FFA900] font-semibold">{t("9")}</button>
            <p className="sm:text-[22px] sm:w-[1020px] m-auto">{t("10")}</p>
          </div>
          <div className="sm:flex-row flex w-full gap-5 flex-col-reverse p-[30px_0] items-center justify-between">
            <div className=" w-full sm:w-[50%] sm:p-0">
              <div className="w-full">
                <p className="text-[28px] text-[#FFA900] pb-3">{t("11")}</p>
                <div className="border-2 sm:p-5 p-3 border-gray border-gray-200 rounded-2xl">
                  <p className="sm:w-[580px] pl-3">{t("12")}</p>

                </div>
              </div>

              <div className="pt-[30px]">
                <p className="text-[28px] text-[#FFA900] pb-3">{t("13")}</p>
                <div className="w-full border-2 border-gray-200 p-[10px_20px] rounded-2xl ">
                  <div className="flex items-center gap-3">
                    <p className="p-2 rounded-md bg-[#F4F4F5]"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                    </p>
                    <p className="font-semibold">{t("14")}</p>
                  </div>

                  <div className="flex p-[20px_0] items-center gap-3">
                    <p className="p-2 rounded-md bg-[#F4F4F5]"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>

                    </p>
                    <p className="font-semibold">{t("15")}</p>
                  </div>


                  <div className="flex items-center gap-3">
                    <p className="p-2 rounded-md bg-[#F4F4F5]"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                    </p>
                    <p className="font-semibold">{t("16")}</p>
                  </div>


                </div>
                <p className="sm:w-[600px] pt-6 text-[#111827]">{t("17")}</p>
              </div>
            </div>

            <div className="sm:w-[50%]">
              <div className="h-[300px]">
                <Image className="rounded-md h-full" src={img4} alt="not found" />
              </div>
              <div className="sm:flex pt-5 sm:h-[300px] h-[700px] items-center gap-5">
                <Image className="rounded-md h-[300px] mb-5 sm:mb-0 sm:h-full sm:w-[410px]" src={img5} alt='not found' />
                <Image className="sm:h-full sm:w-[300px] h-[300px] rounded-md" src={img6} alt='not found' />
              </div>
            </div>


          </div>

        </div>

        <div className="sm:flex p-5 gap-5 items-center justify-between sm:p-[30px_0]">
          <div className="sm:w-[35%]">
            <div className="h-[170px] rounded-2xl bg-[#F9FAFB] flex items-center gap-7 p-5 bg-center bg-cover ">
              <button className="p-3 rounded-2xl mb-5 bg-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8">
                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
              </svg>

              </button>
              <div>
                <p className="text-[30px] font-semibold">24 <span>{t("51")}</span></p>
                <p className="text-[#6B7280] text-[20px]">{t("18")}</p>
              </div>
            </div>

            <div className="pt-5 sm:flex gap-5">
              <div className="sm:h-[260px] sm:w-60 rounded-2xl bg-[#F9FAFB] p-5 bg-center bg-cover ">
                <button className="p-3 rounded-2xl mb-5 bg-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8">
                  <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z" />
                </svg>


                </button>
                <div>
                  <p className="text-[30px] font-semibold">300</p>
                  <p className="text-[#6B7280] text-[20px]">{t("19")}</p>
                </div>
              </div>

              <div className="sm:h-[260px] m-[20px_0] sm:m-0 sm:w-60 rounded-2xl bg-[#F9FAFB] p-5 bg-center bg-cover ">
                <button className="p-3 rounded-2xl mb-5 bg-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8">
                  <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25ZM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h.375a3 3 0 1 1 6 0h3a.75.75 0 0 0 .75-.75V15Z" />
                  <path d="M8.25 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0ZM15.75 6.75a.75.75 0 0 0-.75.75v11.25c0 .087.015.17.042.248a3 3 0 0 1 5.958.464c.853-.175 1.522-.935 1.464-1.883a18.659 18.659 0 0 0-3.732-10.104 1.837 1.837 0 0 0-1.47-.725H15.75Z" />
                  <path d="M19.5 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z" />
                </svg>



                </button>
                <div>
                  <p className="text-[30px] font-semibold">100 т +</p>
                  <p className="text-[#6B7280] text-[20px]">{t("20")}</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ backgroundImage: `url(${img7.src})` }} className="sm:w-[65%] bg-center bg-cover sm:h-[453px] p-7 rounded-2xl bg-[#F9FAFB]">
            <p className="text-[20px] font-semibold text-center">{t("21")}</p>
            <div className="sm:flex sm:justify-center grid justify-center gap-5 p-[20px_0]">
              <div className="p-5 bg-white rounded-2xl m-autom w-[300px] sm:m-0 sm:w-[350px]">
                <p className="flex justify-center items-center gap-2 text-[18px] font-semibold"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                  <path fillRule="evenodd" d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" clipRule="evenodd" />
                </svg>
                  {t("22")}</p>
                <p className="text-[#9CA3AF] pt-3 text-center">+992 88 888 0101</p>
                <p className="text-[#9CA3AF] text-center">{t("23")}</p>
              </div>

              <div className="p-5 bg-white rounded-2xl m-auto w-[300px] sm:w-[350px]">
                <p className="flex justify-center items-center gap-2 text-[18px] font-semibold"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                  <path fillRule="evenodd" d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" clipRule="evenodd" />
                </svg>
                  {t("24")} </p>
                <p className="text-[#9CA3AF] pt-3 text-center">+992 88 888 0101</p>
                <p className="text-[#9CA3AF] text-center">{t("25")}</p>
              </div>
            </div>

            <p className="text-center pt-15 text-[20px] font-semibold">{t("26")}</p>
            <div className="sm:flex sm:w-[600px] pt-4 items-center justify-center m-auto gap-3">
              <div className="flex sm:hidden items-center w-65 justify-between">
                <p className="p-[6px_15px] rounded-2xl bg-white">{t("27")}</p>
                <p className="p-[6px_15px] rounded-2xl bg-white">{t("28")}</p>
              </div>
              <div className="flex sm:hidden items-center pt-5 w-60 justify-between">
                <p className="p-[6px_15px] rounded-2xl bg-white">{t("29")}</p>
                <p className="p-[6px_15px] rounded-2xl bg-white">{t("30")}</p>
              </div>
              <div className="sm:flex hidden w-[600px] pt-4 items-center justify-center m-auto gap-3">
                <p className="p-[6px_15px] rounded-2xl bg-white">{t("27")}</p>
                <p className="p-[6px_15px] rounded-2xl bg-white">{t("28")}</p>
                <p className="p-[6px_15px] rounded-2xl bg-white">{t("29")}</p>
                <p className="p-[6px_15px] rounded-2xl bg-white">{t("30")}</p>
              </div>
            </div>

            <div className="flex sm:w-[600px] pt-4 items-center justify-center m-auto gap-3">
              <p className="p-[6px_15px] rounded-2xl bg-white">{t("31")}</p>
              <p className="p-[6px_15px] rounded-2xl bg-white">{t("32")}</p>
              <p className="p-[6px_15px] rounded-2xl bg-white">{t("33")}</p>
            </div>
          </div>
        </div>

        <div className="w-full p-[30px_20px] sm:p-0">
          <div className="text-center">
            <button className="sm:text-[35px] text-3xl m-auto border-b-3 mb-7 sm:mb-3 border-[#FFA900] font-semibold">{t("34")}</button>
          </div>
          <div className="flex flex-col-reverse sm:flex-row items-center justify-between">
            <div className="sm:w-[50%] pt-10 sm:pt-0">
              <div className="">
                <p className="text-[35px] text-[#E6E6E6] font-bold">{t("35")}</p>
                <div className="flex items-center gap-5">
                  <p className="text-[30px] pr-10 border-r-2 border-gray-200 font-semibold">2170 <span className="text-[20px] font-normal">{t("36")}</span></p>
                  <p className="text-[30px] pl-5 font-semibold">2110 <span className="text-[20px] font-normal">{t("37")}</span></p>
                </div>
                <button className="border-b-2 w-24 pt-7 border-[#FFA900]"></button>
              </div>

              <div className="pt-7">
                <p className="text-[35px] text-[#E6E6E6] font-bold">{t("38")}</p>
                <div className="flex items-center gap-5">
                  <p className="text-[30px] pr-10 border-r-2 border-gray-200 font-semibold">5860 <span className="text-[20px] font-normal">{t("36")}</span></p>
                  <p className="text-[30px] pl-5 font-semibold">6700 <span className="text-[20px] font-normal">{t("37")}</span></p>
                </div>
                <button className="border-b-2 w-24 border-[#FFA900]"></button>
              </div>

              <div className="pt-7">
                <p className="text-[35px] text-[#E6E6E6] font-bold">{t("39")}</p>
                <div className="flex items-center gap-5">
                  <p className="text-[30px] pr-10 border-r-2 border-gray-200 font-semibold">220 <span className="text-[20px] font-normal">{t("36")}</span></p>
                  <p className="text-[30px] pl-5 font-semibold">360 <span className="text-[20px] font-normal">{t("37")}</span></p>
                </div>
              </div>
            </div>

            <div>
              <Image className="w-[550px]" src={img8} alt='not found' />
            </div>
          </div>

        </div>

        <div className="w-full p-[30px_20px] sm:pt-30">
          <div className="text-center">
            <button className="sm:text-[35px] text-3xl m-auto border-b-3 mb-3 border-[#FFA900] font-semibold">{t("40")}</button>
          </div>
          <div className="sm:flex pt-5 items-center justify-between gap-5 ">
            <Card1 svg={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="orange" className="size-13">
              <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
              <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
            </svg>
            } text1={`15000 ${t("42")}`} text2={t("41")} />

            <Card1 svg={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="orange" className="size-13">
              <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25ZM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h.375a3 3 0 1 1 6 0h3a.75.75 0 0 0 .75-.75V15Z" />
              <path d="M8.25 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0ZM15.75 6.75a.75.75 0 0 0-.75.75v11.25c0 .087.015.17.042.248a3 3 0 0 1 5.958.464c.853-.175 1.522-.935 1.464-1.883a18.659 18.659 0 0 0-3.732-10.104 1.837 1.837 0 0 0-1.47-.725H15.75Z" />
              <path d="M19.5 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z" />
            </svg>

            } text1={`70 ${t("43")}`} text2={t("44")} />
          </div>

          <div className="sm:flex sm:p-[20px_0] items-center justify-between gap-5 ">
            <Card2 text1='8 000+' text2={t("45")} svg={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="orange" className="size-11">
              <path fillRule="evenodd" d="M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z" clipRule="evenodd" />
              <path d="M5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z" />
            </svg>
            } />

            <Card2 text1='5+' text2={t("46")} svg={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="orange" className="size-11">
              <path d="M7.493 18.5c-.425 0-.82-.236-.975-.632A7.48 7.48 0 0 1 6 15.125c0-1.75.599-3.358 1.602-4.634.151-.192.373-.309.6-.397.473-.183.89-.514 1.212-.924a9.042 9.042 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75A.75.75 0 0 1 15 2a2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23h-.777ZM2.331 10.727a11.969 11.969 0 0 0-.831 4.398 12 12 0 0 0 .52 3.507C2.28 19.482 3.105 20 3.994 20H4.9c.445 0 .72-.498.523-.898a8.963 8.963 0 0 1-.924-3.977c0-1.708.476-3.305 1.302-4.666.245-.403-.028-.959-.5-.959H4.25c-.832 0-1.612.453-1.918 1.227Z" />
            </svg>

            } />

            <Card2 text1='47+' text2={t("47")} svg={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="orange" className="size-11">
              <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75ZM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 0 1-1.875-1.875V8.625ZM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 0 1 3 19.875v-6.75Z" />
            </svg>

            } />
          </div>
        </div>
      </div >
      

      <div className="p-5 m-5 bg-[#111827] mt-15 sm:m-auto max-w-[1450px]  text-white rounded-2xl ">
        <div className="text-center">
          <button className="text-[35px] m-auto border-b-3 mb-3 border-[#FFA900] font-semibold">{t("48")}
          </button>
          <p className="text-center sm:w-[585px] m-auto p-[20px_0] text-[#D1D5DB]">{t("49")} <span className="text-white font-semibold">{t("50")}</span></p>
        </div>
        <Image className="w-[1200px] p-[20px_0] m-auto" src={img9} alt='not found' />
      </div>

      <div className="max-w-[1350px] m-auto">

        <div className="sm:p-[40px_0] p-[40px_20px] w-full">
          <div className="text-center">
            <button className="sm:text-[35px] text-3xl m-auto border-b-3 mb-3 border-[#FFA900] font-semibold">{t("52")}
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
                  <Card3 img={img10} text1={t("53")} text2={t("54")} text3={t("55")} />
                  <Card3 img={img11} text1={t("53")} text2={t("54")} text3={t("55")} />
                  <Card3 img={img12} text1={t("53")} text2={t("54")} text3={t("55")} />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="sm:flex items-center justify-between gap-5 ">
                  <Card3 img={img12} text1={t("53")} text2={t("54")} text3={t("55")} />
                  <Card3 img={img11} text1={t("53")} text2={t("54")} text3={t("55")} />
                  <Card3 img={img10} text1={t("53")} text2={t("54")} text3={t("55")} />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="sm:flex items-center justify-between gap-5 ">
                  <Card3 img={img10} text1={t("53")} text2={t("54")} text3={t("55")} />
                  <Card3 img={img11} text1={t("53")} text2={t("54")} text3={t("55")} />
                  <Card3 img={img12} text1={t("53")} text2={t("54")} text3={t("55")} />
                </div>
              </SwiperSlide>
            </Swiper>
          </div>


          <button className="flex m-auto mt-10 bg-[#FFA900] items-center text-white gap-2 p-[7px_20px] rounded-3xl ">
            {t("56")} <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="size-5">
              <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
            </svg>


          </button>

        </div>

        <div className="sm:p-[50px_0] p-[0_20px]">
          <div className="text-center">
            <button className="text-[35px] m-auto border-b-3 mb-3 border-[#FFA900] font-semibold">{t("57")}
            </button>
          </div>

          <div className="sm:flex items-center justify-between gap-5 p-[30px_0]">
            <Card4 text1={t("58")} text2={t("59")} text3={t("60")} text4={t("61")} text5={t("55")} />
            <Card4 text1={t("62")} text2={t("63")} text3={t("64")} text4={t("65")} text5={t("55")} />
            <Card4 text1={t("66")} text2={t("67")} text3={t("68")} text4={t("69")} text5={t("55")} />
          </div>


          <button className="flex m-auto mb-20 sm:mb-0 sm:mt-5 bg-[#FFA900] items-center text-white gap-2 p-[7px_20px] rounded-3xl ">
            {t("70")} <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="size-5">
              <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
            </svg>


          </button>

        </div>


      </div>

      <div className="max-w-[1450px] m-5 sm:flex p-5 items-center justify-between bg-[#E5E7EB] rounded-2xl sm:m-auto sm:p-5">
        <div className="sm:w-[50%] sm:p-[10px_50px]">
          <p className="text-4xl font-semibold pb-3">{t("71")}</p>
          <input type="text" placeholder={t("72")} className="p-[10px_20px] focus:outline-none mt-3 w-full sm:w-[450px] bg-white rounded-2xl" />
          <input type="text" placeholder={t("73")} className="p-[10px_20px] focus:outline-none mt-4 w-full sm:w-[450px] bg-white rounded-2xl" />
          <div className="sm:flex items-center mt-4 gap-4">
            <input type="text" placeholder="Email" className="p-[10px_20px] focus:outline-none w-full mb-5 sm:w-[217px] bg-white rounded-2xl" />
            <input type="text" placeholder={t("74")} className="p-[10px_20px] focus:outline-none w-full sm:w-[217px] bg-white rounded-2xl" />

          </div>
          <label className="sm:w-[450px] mt-4 bg-white rounded-xl p-4 shadow-sm flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10  rounded-lg flex items-center justify-center">
              <span className="text-xl"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="orange" className="size-9">
                <path d="M11.47 1.72a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1-1.06 1.06l-1.72-1.72V7.5h-1.5V4.06L9.53 5.78a.75.75 0 0 1-1.06-1.06l3-3ZM11.25 7.5V15a.75.75 0 0 0 1.5 0V7.5h3.75a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h3.75Z" />
              </svg>
              </span>
            </div>
            <div>
              <p>{t("75")}
              </p>
              <p className="text-xs text-gray-500">
                {t("76")}
              </p>
            </div>
            <input type="file" className="hidden" />
          </label>

          <p className="p-[10px_20px] mt-4 mb-5 sm:mb-0 sm:w-[450px] bg-[#1E293B] text-white text-center rounded-3xl">{t("77")}</p>

        </div>
        <div className="sm:w-[50%]">
          <Image className="w-full" src={img13} alt='not found' />
          <div className="sm:flex items-center justify-between sm:w-[75%] m-auto">
            <p className="font-semibold mb-5 flex items-center gap-3 p-[15px_30px] bg-white rounded-2xl"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
              <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
              <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
            </svg>
              contact@company.com</p>
            <p className="font-semibold flex items-center gap-3 p-[15px_30px] bg-white rounded-2xl"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
              <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
            </svg>

              +992 88 888 0101</p>
          </div>
        </div>
      </div>

    </Suspense>




  );
};

export default Page;
