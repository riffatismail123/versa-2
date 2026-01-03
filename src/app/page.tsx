import React from 'react'

const page = () => {
  return (
    <div><figure className="relative min-h-screen w-full bg-[url('/01.png')] bg-cover bg-center bg-no-repeat flex item-center justify-center">
  <img className="w-24 h-14 md:w-58 md:h-auto rounded-full mx-auto" src="/rif.jpeg" alt="" width="384" height="512"/>
  <div className="relative z-10  max-w-3xl mx-auto text-center px-10 py-15 rounded-2xl text-white">
    <blockquote>
      <h1 className="text-3xl text-bold">
       Transform Operations with Intelligent AI Agents
      </h1>
      <p className="text-lg font-medium">
        We design, build, and deploy autonomous AI agents that automate complex workflows, boost productivity, and slash operational costs.
      </p>
    </blockquote>
    <figcaption className="font-bold absolute bottom-10 ml-50">
      <div className="text-sky-300">
        Riffat Ismail
      </div>
      <div className="text-slate-200">
        Staff Engineer, PAIB <br/> Bhowana
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page