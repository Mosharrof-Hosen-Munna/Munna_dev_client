import React from "react";

// Reusable component for column heading text
const FooterHeading = ({ children }) => (
  <h4 className="text-white font-semibold text-lg tracking-wide mb-5">
    {children}
  </h4>
);

// Reusable component for clickable link items
const FooterLink = ({ href = "#", children }) => (
  <li>
    <a
      href={href}
      className="text-gray-400 hover:text-[#F66F55] text-sm font-light transition-colors duration-200 block py-1.5"
    >
      {children}
    </a>
  </li>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#090D10] border-t border-gray-900 text-white font-sans pt-16 pb-8 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* MAIN LINKS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10 md:gap-8 pb-4">
          <div className="lg:col-span-4 space-y-5">
            {/* Logo */}
            {/* LEFT: Logo Area */}
            <div className="flex items-center space-x-3 cursor-pointer select-none">
              {/* Gradient Icon */}
              <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-[#122A25] to-[#091E1A] border border-gray-800/40 flex items-center justify-center relative shadow-inner overflow-hidden group">
                {/* Left upward pillar */}
                <div className="absolute left-2.5 bottom-2.5 w-1.5 h-5 bg-linear-to-t from-[#60EFFF] to-[#B2FF86] rounded-full transform -skew-x-12"></div>

                {/* Middle dipping chevron forming the M */}
                <div className="absolute left-1/2 top-3 w-1.5 h-3.5 bg-[#EFFF86] rounded-full transform -translate-x-1/2 rotate-45 origin-top-left"></div>

                {/* Right upward pillar */}
                <div className="absolute right-2.5 bottom-2.5 w-1.5 h-5 bg-linear-to-t from-[#B2FF86] to-[#EFFF86] rounded-full transform skew-x-12"></div>

                {/* Ambient backing glow */}
                <div className="absolute inset-0 bg-radial from-[#60EFFF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Logo Text */}
              <span className="text-2xl font-bold tracking-wide text-white flex items-baseline">
                MHMunna<span className="text-[#B2FF86] text-xl ml-0.5">.</span>
              </span>
            </div>

            {/* Bio text block */}
            <p className="text-gray-400 text-sm font-light leading-relaxed max-w-sm">
              Crafting clean, maintainable, and high-performance web
              applications using JavaScript, TypeScript, and modern frameworks.
              Focused on bridging the gap between elegant UI/UX designs and
              secure, scalable server architecture.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=mosharrofmunna0@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base md:text-lg font-medium text-white hover:text-[#F66F55] transition-colors duration-200 block pt-2"
            >
              mosharrofmunna0@gmail.com
            </a>
          </div>

          <div className="lg:col-span-2 lg:pl-4">
            <FooterHeading>Explore Link</FooterHeading>
            <ul className="space-y-1">
              <FooterLink>About</FooterLink>
              <FooterLink>Resume</FooterLink>
              <FooterLink>Portfolio</FooterLink>
              <FooterLink>Blog</FooterLink>
            </ul>
          </div>

          {/* COLUMN 3: Services Offered */}
          <div className="lg:col-span-2">
            <FooterHeading>My Services</FooterHeading>
            <ul className="space-y-1">
              <FooterLink>Fullstack Web Development</FooterLink>
              <FooterLink>Website Design</FooterLink>
              <FooterLink>Api Development</FooterLink>
              <FooterLink>Database Design</FooterLink>
            </ul>
          </div>

          {/* COLUMN 4: Socials & Physical Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <FooterHeading>Follow me</FooterHeading>

              {/* Social Media Buttons Row */}
              <div className="flex items-center gap-3">
                {["facebook", "twitter", "dribbble", "behance"].map(
                  (platform) => (
                    <a
                      key={platform}
                      href={`#${platform}`}
                      className="w-10 h-10 rounded-lg bg-[#F66F55] text-white flex items-center justify-center transition-all duration-200 hover:bg-[#e05b41] hover:-translate-y-1 shadow-md shadow-[#F66F55]/10 font-bold capitalize text-sm"
                    >
                      {/* Render standard visual abbreviation handles */}
                      {platform === "facebook" && "f"}
                      {platform === "twitter" && "t"}
                      {platform === "dribbble" && "d"}
                      {platform === "behance" && "Bē"}
                    </a>
                  ),
                )}
              </div>
            </div>

            {/* Address & Phone Direct lines */}
            <div className="space-y-3 pt-2 text-sm text-gray-400 font-light">
              <div className="flex items-start gap-2.5">
                <span className="text-[#F66F55] font-semibold">📍</span>
                <span>Mirpur, Dhaka, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#F66F55] font-semibold">📞</span>
                <a
                  href="tel:1-800-915-6270"
                  className="hover:text-[#F66F55] transition-colors"
                >
                  +88 01986-116253
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-gray-900"></div>

        <div className="flex flex-col  sm:flex-row items-center justify-center gap-4 text-xs md:text-sm text-gray-500 font-light pt-2">
          <p className="text-center sm:text-left">
            All rights reserved &copy; {currentYear} MHMunna.
          </p>
        </div>
      </div>
    </footer>
  );
}
