// components/Testimonials.jsx
import Image from "next/image";
import Heading from "../shared/ui/Heading";

const testimonials = [
  {
    id: 1,
    name: "David Clark",
    title: "CIO, Global Solutions Corp.",
    message:
      "This product is a lifesaver for capturing brainstorming sessions. Precise AI notes and easy access to key meeting moments make it invaluable.",
    avatar: "/avatars/avatar1.png",
    isHighlighted: false,
  },
  {
    id: 2,
    name: "John Stevenson",
    title: "Project Manager at Bright Future Tech",
    message:
      "The screen recording and AI-powered meeting summaries have transformed how we collaborate. No more missed details or manual note-taking—everything is automatically captured and summarized! This tool has saved us hours each week.",
    avatar: "/avatars/avatar2.png",
    isHighlighted: true,
  },
  {
    id: 3,
    name: "Michael Johnson",
    title: "Head of IT, Innovative Enterprises",
    message:
      "This product is a lifesaver for capturing brainstorming sessions. Precise AI notes and easy access to key meeting moments make it invaluable.",
    avatar: "/avatars/avatar3.png",
    isHighlighted: false,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white text-center px-4">
      <Heading>
        Discover the Key Benefits and <br /> Capabilities We Offer
      </Heading>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-[1fr_1.5fr_1fr] gap-8 max-w-[1430px] mx-auto">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className={`
              relative group transition-all duration-300 ease-in-out rounded-3xl flex flex-col justify-between p-6
              ${
                testimonial.isHighlighted
                  ? "bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 shadow-xl text-white backdrop-blur-xl border border-white/20 scale-[1.02]"
                  : "bg-white text-neutral-900 border shadow-md hover:shadow-lg hover:scale-[1.02]"
              }
              ${testimonial.isHighlighted ? "w-[610px] h-[340px]" : "h-[310px]"}
            `}
          >
            {/* Message */}
            <p
              className={`text-base md:text-lg leading-relaxed ${
                testimonial.isHighlighted ? "text-white/90" : ""
              }`}
            >
              {testimonial.message}
            </p>

            {/* Avatar & Info */}
            <div className="flex items-center gap-4 mt-8">
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                width={48}
                height={48}
                className="rounded-full object-cover"
              />
              <div className="text-left">
                <p
                  className={`font-semibold ${
                    testimonial.isHighlighted ? "text-white" : "text-neutral-900"
                  }`}
                >
                  {testimonial.name}
                </p>
                <p
                  className={`text-sm ${
                    testimonial.isHighlighted
                      ? "text-white/80"
                      : "text-neutral-600"
                  }`}
                >
                  {testimonial.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
