import React from 'react'
import {Caprasimo} from 'next/font/google'

const caprasimo = Caprasimo({
     subsets: ["latin"],
     weight: ["400"],
  });

function Projects() {
  return (
    <div className="bg-amber-800">
        <section className="p-12">
          <h1 className="text-4xl text-white">Content Creation and E-commerce Projects</h1>
          <div className="flex flex-row pt-10 justify-center">
            <div className="w-100 h-140 bg-amber-100 rounded-2xl">
              <p>Video</p>
            </div>

             <div className="w-100 h-140 bg-amber-100 rounded-2xl mt-20 ml-10">
              <p>Video</p>
            </div>

              <div className="w-100 h-140 bg-amber-100 rounded-2xl mt-10 ml-10">
              <p>Video</p>
            </div>
          </div>

          <div className="flex flex-row justify-center items-center">
            <p className="m-10 p-2 rounded-3xl bg-amber-100 w-50 text-center"> Content Collections </p>
            <p className="m-10 p-2 rounded-3xl bg-amber-100 w-50 text-center"> Tiktok </p>
          </div>
        </section>
         <section className="p-12">
          <h1 className="text-4xl text-white">Development Projects</h1>
          <div className="pt-10 grid grid-cols-3 gap-1.5">
            <div className="bg-amber-50 w-100 h-100 rounded-2xl">
              <p>Project 1</p>
            </div>
            <div className="bg-amber-50 w-100 h-100 rounded-2xl">
              <p>Project 1</p>
            </div>
            <div className="bg-amber-50 w-100 h-100 rounded-2xl">
              <p>Project 1</p>
            </div>
          </div>
        </section>
    </div>
  )
}

export default Projects