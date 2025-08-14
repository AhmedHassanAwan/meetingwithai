'use client';

import React from 'react';
import Heading from '../shared/ui/Heading';
import CapabilitiesCard from '../shared/ui/CapabilitiesCard';
import { meetingFeatures } from '@/data/capabilitiesData';

const Capibilities: React.FC = () => {
  return (
    <div className="mt-18 px-6 py-10">
      <Heading>
        Discover the Key Benefits and <br /> Capabilities We Offer
      </Heading>

      <div className="container flex flex-wrap  justify-center gap-8 mt-20">
        {meetingFeatures.map((feature, idx) => (
          <CapabilitiesCard key={idx} {...feature} />
        ))}
      </div>
    </div>
  );
};

export default Capibilities;
