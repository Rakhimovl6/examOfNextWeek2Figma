"use client";

import { useParams } from "next/navigation";
import { usePathname, useRouter } from "@/src/i18n/routing";
import { useTranslations } from "next-intl";
import Image from "next/image";
import img1 from "@/public/image 9.png";
import Link from "next/link";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { DialogTitle } from "@radix-ui/react-dialog";
import drowerImg from '@/public/Frame 1261154904.png'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import usaImg from '@/public/united-kingdom (1).png'
import rusImg from '@/public/russia (1).png'
import tjImg from '@/public/flag.png'

export default function Header() {
    const t = useTranslations("Header");
    const router = useRouter();
    const pathname = usePathname();
    const { locale } = useParams();
    const [open, setOpen] = useState(false);

    const [showHeader, setShowHeader] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    const changeLang = (locale: string) => {
        router.replace(pathname, { locale });
        setOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastScrollY) {
                setShowHeader(false);
            } else {
                setShowHeader(true);
            }
            setLastScrollY(window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);


    return (
        <header className={`fixed top-0 left-0 w-full transition-transform duration-300 z-50 ${showHeader ? "translate-y-0" : "-translate-y-full"} bg-white shadow-md`}>
            <div className="flex items-center justify-between p-[20px_10px] sm:p-[20px_100px]">
                <div>
                    <Image className="w-11" src={img1} alt="not found" />
                </div>

                <div className="hidden sm:flex gap-8 text-[16px]">
                    <Link
                        className={`transition-colors duration-200 ${pathname == '/' ? "text-orange-500" : "text-black hover:text-gray-500"}`}
                        href="/"
                    >
                        {t("1")}
                    </Link>
                    <Link
                        className={`transition-colors duration-200 ${pathname == '/novosti' ? "text-orange-500" : "text-black hover:text-gray-500"}`}
                        href="/novosti"
                    >
                        {t("2")}
                    </Link>
                    <Link
                        className={`transition-colors duration-200 ${pathname == '/vakansii' ? "text-orange-500" : "text-black hover:text-gray-500"}`}
                        href="/vakansii"
                    >
                        {t("3")}
                    </Link>
                </div>

                <div className="flex items-center gap-5">
                    <Select value={locale as string} onValueChange={changeLang}>

                        <SelectTrigger className="w-20 border-none shadow-none">
                            <SelectValue placeholder="Язык" />
                        </SelectTrigger>

                        <SelectContent>

                            <SelectItem value="en">
                                <Image className="w-[30px]" src={usaImg} alt='not found' />
                            </SelectItem>
                            <SelectItem value="ru">
                                <Image className="w-[30px]" src={rusImg} alt='not found' />
                            </SelectItem>
                            <SelectItem value="tj">
                                <Image className="w-[30px]" src={tjImg} alt='not found' />
                            </SelectItem>

                        </SelectContent>
                    </Select>


                    <div className="flex sm:hidden items-center gap-5">
                        <Drawer open={open} onOpenChange={setOpen}>
                            <DrawerTrigger asChild>
                                <Button variant="outline">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="w-6 h-6"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </Button>
                            </DrawerTrigger>

                            <DrawerContent className="fixed flex justify-between flex-col bg-[#1F2937] ml-20 sm:ml-300 top-0 left-100 h-full w-[300px]">
                                <DialogTitle className="sr-only">Меню</DialogTitle>
                                <nav className="flex flex-col gap-3 mb-50 p-5">
                                    <Link href="/" className={`p-2 rounded ${pathname === "/" ? "text-orange-500 text-2xl" : "text-white"}`}>{t("1")}</Link>
                                    <Link href="/novosti" className={`p-2 rounded ${pathname === "/novosti" ? "text-orange-500 text-2xl" : "text-white"}`}>{t("2")}</Link>
                                    <Link href="/vakansii" className={`p-2 rounded ${pathname === "/vakansii" ? "text-orange-500 text-2xl" : "text-white"}`}>{t("3")}</Link>
                                </nav>
                                <div className="bg-[#FFA900] p-6">
                                    <p className="font-semibold pb-3">Свяжитесь с нами:</p>
                                    <div className="flex items-center justify-between">
                                        <Image className="w-15" src={drowerImg} alt="not found" />
                                        <p className="flex items-center font-semibold gap-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
                                                <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
                                            </svg>
                                            +992 888880101
                                        </p>
                                    </div>
                                </div>
                            </DrawerContent>
                        </Drawer>
                    </div>
                </div>
            </div>
        </header>
    );
}
