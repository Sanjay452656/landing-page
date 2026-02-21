import React from "react";

const Hero = () => {
  return (
    <div className="bg-[#f1eee9] h-[110vh]  flex items-center justify-around ">
      <section className="left w-[35vw]  flex flex-col gap-4 justify-center  ">
        <div className="text-5xl font-bold ">
          <h1>Find anything </h1>
          <h1>Protect everything</h1>
        </div>
        <div className="text-xl">
          <p className=" color-[#444444]">
            Find, organize, and protect your work with Dropbox Dash. Now with
            advanced search for video, images, and team members—plus generative
            AI capabilities across even more connected apps.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <button className="bg-[#0061fe] rounded-md p-3 cursor-pointer hover:bg-[#024abf]">
            What's new with Dash
          </button>
          <p className="underline cursor-pointer">Try Dropbox free </p>
        </div>
      </section>
      <section className="flex w-[50vw]">
        <video
          className="w-full h-auto"
          src="/src/dash-multimedia-search-homepage-ui-transparent-1080xauto-v3.webm"
          autoPlay
          muted
          loop
          playsInline
        ></video>
      </section>
    </div>
  );
};

export default Hero;
