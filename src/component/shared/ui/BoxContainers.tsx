"use client";

import React from "react";
import { ReactNode } from "react";

export interface BoxProps {
  icon: ReactNode;
  title: string;
  description: string;
}

const Box: React.FC<BoxProps> = ({ icon, title, description }) => {
  return (
    <div className="justify-center shadow-md hover:shadow-lg rounded-xl p-6 w-[900px] min-h-[400px] flex flex-col gap-4 text-left">
      <div className="w-12 h-12 flex items-center justify-center text-4xl text-neutral-800 bg-neutral-100 rounded-full">
        <span className="bg-gradient-to-r from-pink-500 to-blue-500 rounded-full p-2 text-white">
          {icon}
        </span>
      </div>
      <h4 className="text-h4 font-semibold text-neutral-800">{title}</h4>
      <p className="text-[20px] text-neutral-600 leading-relaxed">{description}</p>
    </div>
  );
};

export default Box;
