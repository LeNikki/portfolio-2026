import React from 'react'
import {Caprasimo, Roboto} from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'


const caprasimo = Caprasimo({
     subsets: ["latin"],
     weight: ["400"],
  });

const roboto = Roboto({
     subsets: ["latin"],
     weight: ["400"],
  });

function Frontpage() {
  return (
   <div className="flex flex-col justify-center items-center lg:flex-row flex-wrap">
       <section className="w-1/2 pt-10 items-center flex flex-col">
        <h1 className="text-white  text-lg md:text-8xl leading-25 text-center">
            HI, <span className="italic">I'm</span> Nicole P. Satiembre
        </h1>

         <div className={`${roboto.className} text-white text-center text-xl mt-10`}>
            <h2>Web/Mobile Developer</h2>
            <h2>QA Engineer</h2>
            <h2>UI/UX Designer</h2>
            <h2>Ecommerce VA + Content Creator VA</h2>
        </div>

        <Link href="mailto:nicsatiembre@gmail.com" className="bg-amber-100 p-5 pl-10 pr-10 rounded-2xl mt-10 hover:shadow-xl">
            <p className={`${caprasimo.className} text-amber-900 text-xl`}>Send me a quick email</p>
        </Link>
        </section>

        <section className="pt-10">
        <Image
            src="/frontpage_images/main_cover.png"
            width={500}
            height={500}
            alt="Picture of Nicole Satiembre"
            />
        </section>
    </div>
  )
}

export default Frontpage