import Image from "next/image";
import Link from "next/link";
import { IoCallOutline } from "react-icons/io5";
import { MdAccountBalance } from "react-icons/md";
import { BsCalendarCheckFill } from 'react-icons/bs';
export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-gray-100 via-blue-50 to-blue-300">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 px-6">
        <div className="flex flex-col w-full lg:w-1/2 justify-center gap-6">
          <p className="font-semibold text-blue-400 text-base lg:text-lg flex flex-row gap-2">
            <MdAccountBalance size={24}/> Khaya Consultancy
          </p>
          <h1 className="text-black font-extrabold text-3xl lg:text-5xl leading-tight">
            Expert Accounting & Secretarial Services <br/><span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-700 to-blue-600">for Your Business </span>
          </h1>
          <p className="text-gray-700 text-base lg:text-lg leading-relaxed text-justify">
            Comprehensive company secretarial, accounting and audit solutions — ensuring compliance, accuracy and growth for businesses of all sizes. 
          </p>

          <p className="font-semibold text-blue-600 text-base lg:text-lg flex flex-row gap-2">
            No obligation • Free consultation • Quick response 
          </p>

          <div className="flex gap-4 mt-4">
            <Link href= "#" className="flex items-center bg-blue-500 hover:bg-blue-700 text-white py-2 px-3 lg:px-8 lg:py-3 rounded-xl font-semibold text-base lg:text-lg shadow-md hover:shadow-lg transition-all duration-300">
                <BsCalendarCheckFill className="mr-3 text-xl" />
                Book Appointment
          </Link>
            <button className="flex items-center bg-white/90 hover:bg-white text-black py-2 px-3 lg:px-8 lg:py-3 rounded-xl font-semibold text-base lg:text-lg shadow-md hover:shadow-lg transition-all duration-300">
                <IoCallOutline className="mr-3 text-xl" />
                Call the Clinic
            </button>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
          <div className="relative w-[400px] h-[400px] lg:w-[700px] lg:h-[500px] rounded-2xl">
            <Image
              src="/consultancy.jpg"
              alt="Logo"
              fill
              className="object-contain drop-shadow-[0_0_25px_rgba(6,182,212,0.5)] "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
