import Link from "next/link";
import Image from "next/image";
import MyImage from "@/public/Image.svg";
import img2 from "@/public/Image (1).svg";
import img3 from "@/public/Image (2).svg";

export default function Card() {
    return(
        <div className="w-[400px] h-[320px] bg-[#ffffff]">
            <Image
              src={MyImage}
              width={500}
              height={500}
              alt="a cool image"
            />
            <p className="p-2 text-[#000000]">Какими должны быть условия <br />винной комнаты?</p>
            <p className="pl-2 text-[#7a7a7a]">20.03.26</p>
          </div>
    )
}