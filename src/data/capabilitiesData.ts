// /data/capabilitiesData.ts

import { Sparkles, Mic, Video, Clock, Paperclip, LucideIcon } from "lucide-react";

interface Section {
  title: string;
  bullets: string[];
}

interface TranscriptionItem {
  name: string;
  time: string;
  text: string;
  highlight?: string;
}

interface VideoControl {
  icon: LucideIcon;
}

type MeetingFeature =
  | {
      type: "list";
      title: string;
      description: string;
      icon: LucideIcon;
      sections: Section[];
    }
  | {
      type: "transcription";
      title: string;
      description: string;
      icon: LucideIcon;
            controls: VideoControl[]; 
      transcription: TranscriptionItem[];
        time: string;
    }
  | {
      type: "videos";
      title: string;
      description: string;
      icon: LucideIcon;
      videos: string[];
      controls: VideoControl[];
      time: string;
    };

export const meetingFeatures: MeetingFeature[] = [
  {
    type: "list",
    title: "AI meeting summarization",
    description: "Get concise summaries of your meetings with AI, highlighting key points and action items for quick review.",
    icon: Sparkles,
    sections: [
      {
        title: "Core Features:",
        bullets: ["Instant screen recording functionality with easy sharing."]
      },
      {
        title: "User Experience (UX) Focus",
        bullets: [
          "A clean, intuitive interface with a minimal learning curve.",
          "Quick access to previously recorded sessions."
        ]
      },
      {
        title: "Challenges Discussed:",
        bullets: ["Privacy concerns related to cloud storage and data handling."]
      }
    ]
  },
  {
    type: "list",
    title: "Keep your meeting on track",
    description: "Keep meetings organized with real-time insights and summaries for efficient tracking.",
    icon: Sparkles,
    sections: [
      {
        title: "Completion",
        bullets: ["What did they do so far?", "Approximate time for rest of the work?"]
      },
      {
        title: "Constraint",
        bullets: ["What the obstacles they encounter?"]
      },
      {
        title: "Plan",
        bullets: ["What is the plan for this week?"]
      }
    ]
  },
  {
    type: "transcription",
    title: "Playback with Transcription",
    description: "Seamlessly play audio while viewing real-time transcriptions, making it easy to follow and review key details.",
    icon: Mic,
  controls: [
      { icon: Mic },
      { icon: Video },
      { icon: Clock },
      { icon: Paperclip }
    ],
     time: "02:45",
    transcription: [
      {
        name: "Mark",
        time: "3:34",
        text: "We need it to capture every word for accuracy, but the AI should also be able to summarize the meeting afterward, highlighting key discussions and decisions.",
        highlight: "the meeting"
      },
      {
        name: "John",
        time: "3:41",
        text: "Got it. For the summary, do you want a brief overview with actionable items or a more detailed breakdown?"
      },
         
    ],
      
  },
  {
    type: "videos",
    title: "Take Live Meeting Footnotes",
    description: "Easily capture and organize key points in real-time during meetings for effective review and tracking.",
    icon: Video,
    videos: ["/images/video1.jpg", "/images/video2.jpg" , "/images/video1.jpg", "/images/video2.jpg"],
    controls: [
      { icon: Mic },
      { icon: Video },
      { icon: Clock },
      { icon: Paperclip }
    ],
    time: "02:45"
  }
];
