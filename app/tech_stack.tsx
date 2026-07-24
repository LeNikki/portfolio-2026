import React from 'react'
import Image from 'next/image'
import {Caprasimo} from 'next/font/google'
import Link from 'next/link'

const caprasimo = Caprasimo({
     subsets: ["latin"],
     weight: ["400"],
  });

function TechStack() {
  return (
    <div className="bg-amber-100 flex flex-col md:flex-row flex-wrap">
        <section className="w-1/2 md:full grid grid-cols-2 gap-10 p-10 pl-20">
         <Image
           className="transition-transform duration-300 hover:scale-110 hover:shadow-xl hover:rounded-lg"
           src="/social_icons/cv.svg"
           width={200}
           height={200}
           alt="curriculum vitae resume"
         />
         <div className={`${caprasimo.className} font-black text-8xl`}>
            <p>Soc</p>
            <p>ials.</p>
            </div>
          <Link href="mailto:nicsatiembre@gmail.com">
          <Image
           className="transition-transform duration-300 hover:scale-110 hover:shadow-xl hover:rounded-lg"
           src="/social_icons/email.svg"
           width={200}
           height={200}
           alt="email"/>
           </Link>
        
        <Link href="https://www.linkedin.com/in/nicole-satiembre-04a3b11b1/">
         <Image
           className="transition-transform duration-300 hover:scale-110 hover:shadow-xl hover:rounded-lg"
           src="/social_icons/linkedin.svg"
           width={200}
           height={200}
           alt="linkedin"/>
        </Link>
         <Image
           className="transition-transform duration-300 hover:scale-110 hover:shadow-xl hover:rounded-lg"
           src="/social_icons/upwork.svg"
           width={200}
           height={200}
           alt="upwork"
         />
         <Link href="https://github.com/LeNikki">
          <Image
           className="transition-transform duration-300 hover:scale-110 hover:shadow-xl hover:rounded-lg"
           src="/social_icons/github.svg"
           width={200}
           height={200}
           alt="email"/>
         </Link>
        </section>

        <section className="p-10 w-1/2 flex flex-col justify-center md:full">
            <h2 className={`${caprasimo.className} font-black text-8xl italic text-amber-800`}>Tech Skills</h2>
            <ul className="text-lg pt-10 tracking-wide leading-10 rounded-2xl">
                <li key={1}>Flutter Mobile - Cross Platform (Android and IOS)</li>
                <li key={2}>ReactJS/NextJS MERN full stack</li>
                <li key={3}>Firebase</li>
                <li key={4}>QA Automation with Cypress and Appium and Testing</li>
                <li key={5}>Postman API</li>
                <li key={6}>MySQL</li>
                <li key={7}>Social Media Video and Photo editor</li>
                <li key={7}>Shopify, Tiktok Shop, Facebook Marketplace, Wordpress Woocommerce</li>
            </ul>
        </section>
    </div>
  )
}

export default TechStack