import React, { useEffect, useState } from "react";

function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 mt-12 md:mt-32 order-2 md:order-1">
          <div className="space-y-12">
            <h1 className="text-5xl font-bold">
              Hello, welcome here to learn something{" "}
              <span className="text-pink-500">new everyday!!!</span>
            </h1>
            <p className="text-xl mb-8">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Adipisci
              dignissimos libero perspiciatis nostrum aspernatur amet tenetur
              consequatur a doloremque consectetur, delectus id, et ratione rem.
            </p>
            <label className="input">
            {/* <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor" 
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
      <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
    </g>
  </svg> */}
            <input type="text" className="grow " placeholder="Email" />
          </label>
          </div>

          
          <button className="btn btn-secondary mt-4 mb-4 ">Get Started</button>
        </div>
        <div className="w-full md:w-1/2 order-1">
            <img src="/book.jpg" alt="Banner" className="h-full w-full mt-5 "  />
        </div>
      </div>
    </>
  );
}

export default Banner;
