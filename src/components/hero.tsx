import React from "react";
import Button from "./Button";

const Hero = () => {
  return (
    <section className="relative h-dvh w-screen">
      <div className="relative overflow-hidden bg-blue-50 h-dvh">
        <div className="absolute inset-0 w-full h-full" id="vicew-frame">
          <video
            src="/videos/hero-0.mp4"
            autoPlay
            loop
            muted
            className="object-cover h-full w-full"
          />
        </div>
        <h1 className="special-font lg:text-[12rem] font-zentry font-[900] absolute z-10 bottom-5 text-blue-75 uppercase sm:text-7xl md:text-9xl sm:right-10">
          g<b>a</b>ming
        </h1>
        <div className="flex flex-col gap-3 absolute top-5 left-5 z-20 items-start">
          <h2 className="special-font lg:text-[12rem] font-zentry font-[900]   text-[white] uppercase sm:text-7xl md:text-9xl ">
            REDIF <b>N</b>
          </h2>
          <p className="font-robert-regular text-blue-75 max-w-64">
            ENTER THE METAGME LAYER <br />
            unleash the play economy
          </p>
          <Button />
        </div>
        <h2 className="lg:text-[12rem] font-zentry font-[900] absolute z-9 bottom-5 text-[black] uppercase sm:text-7xl md:text-9xl sm:right-10">
          g<b>a</b>ming
        </h2>
      </div>
    </section>
  );
};

export default Hero;
