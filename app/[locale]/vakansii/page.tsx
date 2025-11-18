"use client"
import { useState } from "react";
import RegionItem from "@/components/bg";
import { Input } from "@/components/ui/input"
import Card4 from "@/components/card4";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname, useRouter } from "@/src/i18n/routing";
import { useParams } from "next/navigation";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { DialogTitle } from "@radix-ui/react-dialog";

const page = () => {
  const t = useTranslations("vakancii");
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useParams();
  const changeLang = (locale: string) => {
    router.replace(pathname, { locale });
  };
  let [bg, setBg] = useState(false)
  let [open, setOpen] = useState(false)

  return <div className="max-w-[1350px] mt-5 sm:mt-[100px] m-auto sm:p-[100px_0] p-[10px_20px]">
    <div className="sm:flex justify-between gap-20">
      <div className="sm:w-[30%] sm:block hidden">
        <p className="text-2xl font-semibold pb-3">{t("1")}</p>
        <div className="p-2 bg-[#F9FAFB] mb-[60px] rounded-2xl">
          <RegionItem title={t("2")} count={8} />
          <RegionItem title={t("3")} count={12} />
          <RegionItem title={t("4")} count={2} />
          <RegionItem title={t("5")} count={1} />
          <RegionItem title={t("6")} count={""} />
          <RegionItem title={t("7")} count={3} />
          <RegionItem title={t("8")} count={""} />
          <RegionItem title={t("9")} count={""} />
          <RegionItem title={t("10")} count={""} />
        </div>

        <button className="border-t-3 pl-20  border-[#FFA900] p-[30px_0]"></button>

        <p className="text-2xl font-semibold pb-3">{t("11")} </p>
        <div className="p-2 bg-[#F9FAFB] rounded-2xl">
          <RegionItem title={t("12")} count={8} />
          <RegionItem title={t("13")} count={12} />
          <RegionItem title={t("14")} count={2} />
          <RegionItem title={t("15")} count={1} />
          <RegionItem title={t("16")} count={""} />
          <RegionItem title={t("17")} count={3} />
          <RegionItem title={t("18")} count={""} />
          <RegionItem title={t("19")} count={""} />
          <RegionItem title={t("20")} count={""} />
          <RegionItem title={t("21")} count={""} />
        </div>


      </div>

      <div className="sm:w-[70%] pt-20">
        <p className="text-4xl font-semibold">{t("22")}</p>
        <div className="flex p-[20px_0] justify-between items-center">
          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
                <p className="p-2 rounded-[50%] sm:hidden  bg-[#FFA900]"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                </svg>
                </p>
            </DrawerTrigger>

            <DrawerContent className="fixed flex justify-between flex-col p-5 ml-20 sm:ml-300 top-0 left-100 h-full w-[350px]">
              <DialogTitle className="sr-only">Меню</DialogTitle>

              <div className="grow overflow-y-auto">

                <div>
                  <p className="text-2xl font-semibold pb-3">{t("1")}</p>
                  <div className="p-2 bg-[#F9FAFB] mb-[60px] m-auto rounded-2xl">
                    <RegionItem title={t("2")} count={8} />
                    <RegionItem title={t("3")} count={12} />
                    <RegionItem title={t("4")} count={2} />
                    <RegionItem title={t("5")} count={1} />
                    <RegionItem title={t("6")} count={""} />
                    <RegionItem title={t("7")} count={3} />
                    <RegionItem title={t("8")} count={""} />
                    <RegionItem title={t("9")} count={""} />
                    <RegionItem title={t("10")} count={""} />
                  </div>

                  <button className="border-t-3 pl-20  border-[#FFA900] p-[30px_0]"></button>
                </div>

                <div>
                  <p className="text-2xl font-semibold pb-3">{t("11")} </p>
                  <div className="p-2 bg-[#F9FAFB] rounded-2xl">
                    <RegionItem title={t("12")} count={8} />
                    <RegionItem title={t("13")} count={12} />
                    <RegionItem title={t("14")} count={2} />
                    <RegionItem title={t("15")} count={1} />
                    <RegionItem title={t("16")} count={""} />
                    <RegionItem title={t("17")} count={3} />
                    <RegionItem title={t("18")} count={""} />
                    <RegionItem title={t("19")} count={""} />
                    <RegionItem title={t("20")} count={""} />
                    <RegionItem title={t("21")} count={""} />
                  </div>
                </div>

              </div>

            </DrawerContent>
          </Drawer>
          <Input className="sm:w-[800px] w-60 p-[7px_30px]" placeholder={t("23")} />
          <p className="p-[7px_20px] rounded-[30px] bg-[#FFA900]"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          </p>
        </div>
        <div className="w-full p-[10px_0]">
          <Card4 text1={t("24")} text2={t("25")} text4={t("27")} text3={t("26")} text5={t("28")} />
          <Card4 text1={t("29")} text2={t("25")} text4={t("31")} text3={t("30")} text5={t("28")} />
          <Card4 text1={t("32")} text2={t("25")} text4={t("34")} text3={t("33")} text5={t("28")} />
          <Card4 text1={t("24")} text2={t("25")} text4={t("36")} text3={t("37")} text5={t("28")} />
        </div>
      </div>
    </div>
  </div>;
};

export default page;
