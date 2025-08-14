'use client';

import { useState } from 'react';
import Heading from '../shared/ui/Heading';
import Button from '../shared/ui/Button';

const faqs = [
  {
    question: 'How does Integratron sync with my meeting platforms?',
    answer:
      'Integratron seamlessly integrates with Zoom, Meet, Teams, and Slack, allowing you to record and transcribe meetings directly within these platforms without additional setup.',
  },
  {
    question: 'Can I access transcriptions after the meeting ends?',
    answer: 'Yes, all transcriptions are saved and accessible after your meetings.',
  },
  {
    question: 'Is it possible to search for specific topics within the transcriptions?',
    answer: 'Absolutely. You can search for keywords and jump to specific moments.',
  },
  {
    question: 'What formats are available for exporting the transcriptions?',
    answer: 'You can export transcriptions in TXT, PDF, DOCX, and JSON formats.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-24 px-6 md:px-10">
      <Heading>
        Get Answers <br /> to Your Top Questions
      </Heading>

      <div className="flex  container justify-center items-center gap-20 mt-20">
        {/* Left CTA Box */}
        <div className="bg-neutral-100 rounded-3xl shadow-lg border border-neutral-200 p-10">
          <div className='w-[400px]'>
            <h2 className="text-h2 font-bold text-neutral-800 mb-4">
              Didn`t get <br/> your answer yet?
            </h2>
            <p className="text-neutral-500 text-lg">
              We haven’t received your response yet. Please <br/>
               let us know if you need any further assistance.
            </p>
          </div>

          <div className="mt-8">
            <Button>Hit your mail</Button>
          </div>
        </div>

        {/* Accordion */}
        <div className="md:col-span-2 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-neutral-200 pb-6"
            >
              <button
                className="w-full flex justify-between items-center text-left group"
                onClick={() => toggle(index)}
              >
                <span className="text-h5 font-semibold text-neutral-800 group-hover:text-black transition">
                  {faq.question}
                </span>
                <span className="text-3xl font-bold text-neutral-400 ml-4">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              {openIndex === index && (
                <p className="mt-4 text-neutral-600 text-xl leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
