import Image from "next/image";
import Link from "next/link";
import MyImage from "@/public/Image.svg";
import img2 from "@/public/Image (1).svg";
import img3 from "@/public/Image (2).svg";
import Card from "@/components/UI/card"

export default function Header() {
    return(
        <nav className=" flex gap-5 mt-8  bg-[#ffffff] justify-center w-[1160px] h-[60px] items-center">
            <Link className="text-[#000000]" href="/">О компании</Link>
            <Link className="text-[#000000]" href="/">Галерея</Link>
            <Link className="text-[#000000]" href="/">Услуги</Link>
            <Link className="text-[#000000]" href="/">Наши проекты</Link>
            <Link className="text-[#000000]" href="/">Для дизайнеров</Link>
            <Link className="text-[#000000]" href="/">Контакты</Link>
        </nav>
    )
}