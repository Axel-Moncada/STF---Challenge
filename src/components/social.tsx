import React from "react";

const social = () => {
  const socialLinks = [
    {
      id: 1,
      name: "TikTok",
      url: "https://www.tiktok.com",
      icon: "/src/assets/icons/tiktok.png",
    },
    {
      id: 2,
      name: "Instagram",
      url: "https://www.instagram.com",
      icon: "/src/assets/icons/instagram.png",
    },
    {
      id: 3,
      name: "Facebook",
      url: "https://www.facebook.com",
      icon: "/src/assets/icons/facebook.png",
    },
  ];
  return (
    <>
      <div className="w-full mb-10 md:mt-[-40px]">
        <div className="flex flex-row gap-4 items-center justify-center">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={link.icon}
                alt={link.name}
                className="w-[39px] h-[39px] hover:scale-110 transition-transform"
              />
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default social;
