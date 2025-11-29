import Image from "next/image";
import Link from "next/link";
import { RiTeamLine } from "react-icons/ri";
import { IoMdTime } from "react-icons/io";
import { TiTickOutline } from "react-icons/ti";

export default function About(){
    const info =[
        {
            icon: <RiTeamLine/>,
            desc: "Expect Team"
        },

        {
            icon: <TiTickOutline/>,
            desc: "100% Compliant"
        },

        {
            icon: <IoMdTime/>,
            desc: "24/7 Support"
        }
    ]
    return(
        <section className="w-full relative min-h-screen py-4 lg:py-20 bg-linear-to-br from-white to-blue-200" id="about">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-y-10 px-6">

                {/* IMAGE */}
                <div className="w-full lg:w-3/7 flex justify-center lg:justify-end flex-col gap-y-4 mx-8">
                    <div className="relative w-full h-[340px] lg:w-[600px] lg:h-[520px]">
                        <Image
                            src="/image1.jpg"
                            alt="Picture"
                            fill
                            className="rounded-2xl object-cover shadow-lg"
                        />
                    </div>
                </div>

                {/* TEXT */}
                <div className="w-full lg:w-1/2 space-y-6">
                    <div className="p-1 rounded-xl bg-blue-500 text-yellow-100 w-full lg:w-1/4">
                        <p className="text-sm font-extrabold text-center text-white">About Us</p>
                    </div>

                    <h2 className="text-black text-2xl lg:text-4xl font-extrabold leading-tight">
                       Your Trusted Partner in <br/><span><span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-700 to-blue-600">Business Success</span> </span>
                    </h2>

                    <p className="text-gray-600 text-base lg:text-lg leading-relaxed text-justify font-medium">
                       At <span className="text-blue-500">Khaya Consultancy</span>, 
                       we believe that every business deserves access to world-class accounting, 
                       secretarial, and audit services — regardless of size or industry. 
                    </p>

                    <p className="text-gray-600 text-base lg:text-lg leading-relaxed text-justify font-medium">
                        Our mission is to empower businesses with accurate financial insights, seamless compliance management,
                        and strategic guidance that drives sustainable growth. We're not just service providers; we're your trusted advisors,
                        committed to your long-term success. .
                    </p>

                    <p className="text-gray-600 text-base lg:text-lg leading-relaxed text-justify font-medium">
                        With a team of certified professionals and years of experience across diverse industries,
                         we deliver personalized solutions that address your unique challenges. From startups to established corporations, 
                         we're here to simplify complexity and help you focus on what matters most — growing your business. 
                    </p>

                    <div className="flex flex-row gap-16 items-center text-center">
                        {info.map((item, index) => (
                            <div key={index} className="flex flex-col gap-2 items-center">
                                <div className="text-6xl text-blue-500">{item.icon}</div>
                                <p className="text-gray-600 text-sm lg:text-base font-medium">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <Link href="/about" className="text-blue-600 font-bold hover:text-blue-700 transition duration-200">
                        Discover More About Us
                    </Link>
                </div>
            </div>
        </section>
    )
}
