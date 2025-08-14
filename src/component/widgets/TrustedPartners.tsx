  import React from "react";
  import { FaRegGem, FaSatelliteDish, FaLayerGroup, FaPaperPlane } from "react-icons/fa";
  import { IconType } from "react-icons";

  interface Partner {
    name: string;
    Icon: IconType;
  }

  const partners: Partner[] = [
    { name: "Dexign", Icon: FaRegGem },
    { name: "Wayline", Icon: FaSatelliteDish },
    { name: "Emblem", Icon: FaLayerGroup },
    { name: "Optimal", Icon: FaPaperPlane },
  ];

  function TrustedPartners() {
    return (
        <div className="max-w-7xl  py-16 mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
            <p className="text-gray-800 text-sm md:text-[30px] leading-10 font-semibold">
            20+ partners have <br/> placed their trust in us.
          </p>
        </div>
          <div className="flex items-center gap-14 flex-wrap">
            {partners.map(({ name, Icon }) => (
              <div key={name} className="flex items-center gap-6 text-gray-700">
                <Icon className="text-[70px]" />
                <span className="font-semibold text-p">{name}</span>
              </div>
            ))}
          </div>
        </div>
    );
  }

  export default TrustedPartners;
