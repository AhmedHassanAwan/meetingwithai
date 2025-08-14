// components/Footer.tsx
import React from 'react'
import Link from 'next/link'

const footerLinks = [
  {
    title: 'Product',
    links: ['Features', 'Solutions', 'Tutorials', 'Pricing'],
  },
  {
    title: 'Company',
    links: ['About us', 'Careers', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Terms', 'Privacy'],
  },
  {
    title: 'Social',
    links: ['Twitter (X)', 'LinkedIn', 'Dribbble'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-neutral-50 text-neutral-700 border-t border-neutral-200 mt-20">
      <div className="container py-10">
        {/* Main layout */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-start md:space-x-0">
          {/* Left section: Logo + Description */}
          <div className="w-full md:w-[50%]">
            <div className="font-bold text-xl mb-2">lumen.io</div>
            <p className="text-xl text-neutral-500 leading-relaxed">
              We provide tools for capturing screenshots,
              transcribing speech, and summarizing content with AI.
            </p>
          </div>

          {/* Right section: Link columns */}
          <div className="w-full md:flex md:justify-end md:space-x-24 mt-8 md:mt-0">
            {footerLinks.map((section) => (
              <div key={section.title} className="mb-6 md:mb-0">
                <h4 className="font-semibold text-h4 mb-2">{section.title}</h4>
                <ul className="space-y-3 text-sm mt-5 text-neutral-600">
                  {section.links.map((link) => (
                    <li key={link}>
                      <Link href="#">
                        <span className="hover:underline cursor-pointer text-xl">{link}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-10 text-sm text-neutral-400 text-center">
          © 2025 lumen.io. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
