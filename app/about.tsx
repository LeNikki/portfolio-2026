import React from 'react'
import {Carlito, Merriweather, Caprasimo} from 'next/font/google'
import experience, { type Experience } from '../public/experience/experience';

const carlito = Carlito({
  subsets: ["latin"],
  weight: ["400"],
});

const merriweather = Merriweather({
  subsets: ["latin"],
});
const caprasimo = Caprasimo({
     subsets: ["latin"],
     weight: ["400"],
  });

function About() {
  return (
    <div >
        <div className="flex flex-row justify-between">
            <section className="w-1/2">
            <h3 className={`text-white text-5xl ml-20 ${caprasimo.className}`}>Education</h3>
            <section className="mt-10">
                <h2 className={` text-white text-xl font-bold ml-20`}>Year Graduated: 2024</h2>
            </section>
            <hr className=' mx-20 my-1 border-t-2 border-white'></hr>
             <section className="">
                <div className={`text-white flex justify-between mx-20`}>
                    <p className={`text-lg font-bold`}> Cebu Technological University </p>
                </div>
                <div className="mx-20">
                    <p className={` text-white`}>BS Computer Engineering</p>
                    <p className={` text-white`}>DOST JLSS Scholar</p>
                    <p className={` text-white`}>Academic Awardee</p>
                </div>
            </section>
            <div className="flex flex-col justify-center items-center">
                <div className="border border-solid border-amber-50 mx-20 my-5 ">
                    <p className={` text-white p-5`}>
                        The most pivotal project during my college years was our thesis, where we developed an assistive device for visually impaired individuals. The device helps users identify signs and text, navigate crosswalks through car and object detection, and improves visibility in low-light conditions using an enhanced night vision model.
                    </p>
                </div>
            </div>
        </section>
        <div className="w-1/2  border-r-4 mb-10">
        <h3 className={`text-white text-5xl ml-5 ${caprasimo.className}`}>Work Experience</h3>
        {experience.map((exp: Experience) =>(
            <div key={exp.id}>
             <section className={`flex flex-row justify-between text-white px-10 pt-10 mb-5`}>
                <p className={` text-lg font-bold`}> ✦ {exp.place}</p>
                <p className={` text-lg font-bold`}>{exp.title}</p>
            </section>
           <div className="flex flex-col justify-center items-center mx-10">
             <div className="border border-solid border-amber-50">
                <p className={` text-white p-5`}>
                    {exp.work}
                </p>
            </div>
           </div>
           </div>
        ))}
        
        </div>
       </div>
    </div>
  )
}

export default About