import Heading from "../shared/ui/Heading";
import Button from "../shared/ui/Button";

export default function CtaRecordingStart() {
  return (
    <section className="relative py-28 px-4  text-center">
      {/* Glow Gradient Background */}
      <div
        className="absolute inset-0 z-0"
        aria-hidden="true"
      >
        <div className="absolute w-full  rounded-full  h-[600px]  blur-[170px] opacity-60 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10">
        <Heading>
          Begin Your Recording <br /> Journey Now
        </Heading>

        <div className="mt-10 flex justify-center">
          <div className="relative">
            <Button>
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
