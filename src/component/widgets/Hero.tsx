'use client';

import Button from '../shared/ui/Button';

const Hero = () => {
  return (
    <section className="relative py-10 flex flex-col items-center">
      <div className="container text-center flex flex-col items-center justify-center space-y-6 relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[85px] text-dark-900 leading-tight">
          Meeting with <br className="hidden sm:block" />
          <span className="text-dark-900">AI-Powered Recording</span>
        </h1>

        <p className="text-base sm:text-lg md:text-p text-neutral-800">
          Effortlessly capture, transcribe, and analyze every meeting for <br className="hidden sm:block" />
          improved productivity and clarity.
        </p>

        <Button>Start 30 days free trial</Button>
      </div>

      {/* 💥 Gradient Background Behind Video */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="custom-glow-gradient"/>
      </div>

      {/* 📹 Video Content */}
      <div className="relative w-full mt-4.5 px-4 sm:px-6 lg:px-8 z-10">
        <iframe
          src="https://www.youtube.com/embed/rarYIUnuGa0?autoplay=1&mute=1&controls=1&rel=0"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="w-[1540px] mx-auto h-[520px] sm:h-[600px] mt-10 md:h-[720px] lg:h-[800px] xl:h-[700px] rounded-3xl relative z-10"
        />
      </div>
    </section>
  );
};

export default Hero;
