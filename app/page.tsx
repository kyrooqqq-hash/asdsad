import Image from "next/image";
import Link from "next/link";
import MyImage from "@/public/Image.svg";
import img2 from "@/public/Image (1).svg";
import img3 from "@/public/Image (2).svg";
import Card from "@/components/UI/card"
import Header from "@/components/Layout/header";

export default function Home() {
  return (
    
    
    <div className=" bg-[#F4F2EE] min-h-screen flex flex-col items-center">

      <Header/>

      <div className=" flex flex-col items-start w-[1160px] mt-8">
        <h1 className="text-[#000000] text-3xl font-bold text-left">Полезные статьи о <br/> хранении вина</h1>
        <div className="flex flex-col gap-8 pt-4 w-[1160px]">

          <div className="flex flex-row gap-4">
            <Card/>
            <Card/>
            <Card/>
          </div>

          <div className="flex flex-row gap-4">
            <Card/>
            <Card/>
            <Card/>
          </div>

          <div className="flex flex-row gap-4">
            <Card/>
            <Card/>
            <Card/>
          </div>

          <div className="flex flex-row gap-4">
            <Card/>
            <Card/>
            <Card/>
          </div>

          <div className="flex flex-row gap-4">
            <Card/>
            <Card/>
            <Card/>
          </div>

        </div>
      </div>
    </div>

  );
}