import Image from "next/image";
import {Merriweather} from 'next/font/google';
import Frontpage from './frontpage';
import TechStack from "./tech_stack";
import About from "./about";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export default function Home() {
  return (
    <div className={`${merriweather.className} bg-amber-800`}>
       <div>
        <Frontpage/>
        <div className = "h-20"></div>
        <TechStack/>
        <div className = "h-20"></div>
        <About/>
       </div>
    </div>
  );
}
