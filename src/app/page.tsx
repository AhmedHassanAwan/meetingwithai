import Capibilities from "@/component/widgets/Capibilities";
import Hero from "@/component/widgets/Hero";
import Image from "next/image";
import TrustedPartners from '@/component/widgets/TrustedPartners';
import Testimonials from "@/component/widgets/Testimonials";
import MeetingSync from "@/component/widgets/MeetingSyncSteps"
import FAQ from "@/component/widgets/FAQ";
import CtaRecordingStart from "@/component/widgets/CtaRecordingStart";
export default function Home() {
  return (
    <main className="relative">

      <Hero />
    <TrustedPartners/>
      <Capibilities />
      <Testimonials/>
      <MeetingSync/>
      <FAQ/>
      <CtaRecordingStart/>

    </main>
  );
}

