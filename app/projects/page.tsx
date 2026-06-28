import React from 'react'
import {Caprasimo} from 'next/font/google'

const caprasimo = Caprasimo({
     subsets: ["latin"],
     weight: ["400"],
  });

function Projects() {
  return (
    <div className="bg-amber-800 h-screen">
        <h1 className={`${caprasimo.className} `}>Projects</h1>
    </div>
  )
}

export default Projects