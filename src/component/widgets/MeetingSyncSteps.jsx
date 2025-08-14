"use client";

import Heading from "@/component/shared/ui/Heading";
import Box from "@/component/shared/ui/BoxContainers";
import { AiOutlineVideoCamera } from "react-icons/ai";
import { BsRecordCircle } from "react-icons/bs";
import { BiMessageSquareDetail } from "react-icons/bi";
import { FiFolder } from "react-icons/fi";

const steps = [
  {
    id: 1,
    label: "Join a Zoom meeting as usual.",
    description:
      "Simply start your Zoom meeting the same way you always do. Our system works quietly in the background.",
    icon: <AiOutlineVideoCamera />,
  },
  {
    id: 2,
    label: "Auto recording and transcription.",
    description:
      "No need to take manual notes. Every word is automatically recorded and transcribed in real-time.",
    icon: <BsRecordCircle />,
  },
  {
    id: 3,
    label: "Share transcription with participants.",
    description:
      "Instantly share the generated transcript with all meeting attendees for better collaboration.",
    icon: <BiMessageSquareDetail />,
  },
  {
    id: 4,
    label: "Access recordings and transcripts after meetings.",
    description:
      "Easily revisit and search through past recordings and transcripts anytime you need.",
    icon: <FiFolder />,
  },
];

export default function MeetingSyncSteps() {
  return (
    <section className="py-24 bg-neutral-50 px-6">
      <Heading className="text-4xl md:text-5xl font-extrabold leading-tight max-w-4xl mx-auto text-neutral-800 text-center">
        Sync and Transcribe Every <br /> Meeting Effortlessly
      </Heading>

      <div className="flex justify-center gap-8 container ">
        {steps.map(({ id, label, description, icon }) => (
          <Box key={id} icon={icon} title={label} description={description} />
        ))}
      </div>
    </section>
  );
}
