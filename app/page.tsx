"use client";
import { useEffect, useState } from "react";
import Announcement from "./layout/announcement/announcement";

/**
 * Home Component
 * -----------------
 * Landing page component for the Apex website.
 * Features:
 * - Full-screen hero section
 * - Logo and tagline display
 * - Footer with copyright notice
 *
 * Notes:
 * - Uses TailwindCSS for layout and styling
 * - Fully responsive with `sm:` breakpoints
 * - IDs added for accessibility and analytics tracking
 * - Pointer events disabled on root container (non-interactive background effect)
 */

export default function Home() {
  const [announcement, setAnnouncement] = useState<boolean>(true);

  return (
    // Root container: full-screen flex layout, centered content
    // pointer-events-none prevents accidental clicks, select-none disables text selection
    <div
      id="home-root"
      className="flex flex-col justify-between items-center bg-white w-full h-screen pointer-events-none select-none"
    >
      {announcement && <Announcement stateHandlerFunction={setAnnouncement} />}

      {/* Main Content Section */}
      {/* Centers the logo and tagline vertically and horizontally */}
      <div
        id="home-main-content"
        className="flex flex-col flex-grow justify-center items-center gap-5 sm:gap-6 opacity-80 p-7 sm:px-3"
      >
        {/* Logo and tagline row */}
        {/* Horizontal layout for logo, divider, and tagline */}
        <div
          id="home-logo-tagline-row"
          className="flex flex-row justify-center items-center gap-5 sm:gap-6"
        >
          {/* Logo / Main Title */}
          {/* Poppins font, large font size, shadow effect for text */}
          <h1
            id="home-logo"
            className="shadow-text font-poppins text-[70px] sm:text-[100px]"
          >
            apex
          </h1>

          {/* Divider Line */}
          {/* Thin vertical line separating logo from tagline */}
          <div
            id="home-divider"
            className="bg-[#a8a8a8] shadow-inner w-[1px] sm:w-0.5 h-17 sm:h-20"
          ></div>

          {/* Taglines Section */}
          {/* Flex column for multiple lines of taglines */}
          <div
            id="home-taglines"
            className="flex flex-col justify-center items-start sm:items-start gap-0.5 text-left"
          >
            {/* Individual tagline lines */}
            {/* Mono font, small font size, shadow for better readability */}
            <p
              id="tagline-1"
              className="shadow-text font-mono text-[10px] sm:text-[15px]"
            >
              A DESIGN 🎨
            </p>
            <p
              id="tagline-2"
              className="shadow-text font-mono text-[10px] sm:text-[15px]"
            >
              AND DEVELOPMENT 🔧
            </p>
            <p
              id="tagline-3"
              className="shadow-text font-mono text-[10px] sm:text-[15px]"
            >
              STUDIO, BASED IN THE 🌨
            </p>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      {/* Stays at the bottom of the screen */}
      <footer id="home-footer" className="flex justify-center p-7 w-full">
        {/* Copyright / Legal Notice */}
        {/* Low opacity for subtlety, mono font for branding consistency */}
        <p
          id="footer-text"
          className="opacity-50 shadow-text font-mono text-[7px] sm:text-[12px]"
        >
          2025 APEX CORP. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
}
