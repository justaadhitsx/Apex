import { AnimatePresence, motion } from "motion/react";
import React, { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";

const announcementAnimationVariant = {
  hidden: {
    opacity: 0,
    filter: "blur(4px)",
    y: 7,
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
  },
};

interface AnnouncementProps {
  stateHandlerFunction: React.Dispatch<React.SetStateAction<boolean>>;
}

const Announcement: React.FC<AnnouncementProps> = ({
  stateHandlerFunction,
}) => {
  return (
    <div className="absolute inset-0 flex flex-col justify-center items-center gap-3 pointer-events-auto">
      <motion.div
        variants={announcementAnimationVariant}
        initial="hidden"
        animate="visible"
        transition={{
          duration: 1.2,
          ease: [0.25, 0.1, 0.25, 1],
          delay: 0.3,
        }}
        className="z-10 relative flex flex-col items-center gap-6 bg-[#EDEDED] backdrop-blur-xl px-7 border border-black/7 rounded-[12px] w-[600px] h-auto"
        style={{
          backdropFilter: "blur(15.899999618530273px)",
          WebkitBackdropFilter: "blur(15.899999618530273px)",
          boxShadow:
            "0px 4px 9px 0px #8080801A, " +
            "0px 17px 17px 0px #80808017, " +
            "0px 38px 23px 0px #8080800D, " +
            "0px 68px 27px 0px #80808003, " +
            "0px 107px 30px 0px #80808000",
          background: "rgba(90, 90, 90, 0.4)",
          padding: "20px",
          isolation: "isolate",
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => stateHandlerFunction(false)}
          className="top-3 right-3 absolute text-white hover:text-white/85 cursor-pointer"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        <motion.h2
          className="shadow-text-white-underlined after:w-full after:h-0.5 font-mono text-transparent text-2xl uppercase after:content-['']"
          initial={{ opacity: 0, filter: "blur(2px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: 0.9,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.3,
          }}
        >
          ANNOUNCEMENT
        </motion.h2>

        <motion.p
          className="shadow-text-white px-1 font-mono sm:text-[14px] uppercase"
          initial={{ opacity: 0, filter: "blur(3px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: 1.2,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.4,
          }}
        >
          {`Apex is currently under development. You’re viewing an early wireframe version of the platform. We appreciate your patience as we continue to build and refine the full experience. Explore our current development progress in the status graph below.`}
        </motion.p>

        <div className="flex justify-center items-center w-auto h-auto">
          <motion.svg
            width="526"
            height="250"
            viewBox="0 0 526 250"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.path
              initial={{ pathLength: 0, filter: "blur(3.5px)", opacity: 0 }}
              animate={{ pathLength: 1, filter: "blur(0px)", opacity: 1 }}
              transition={{
                duration: 2.5,
                delay: 0.2,
                ease: "easeInOut",
              }}
              d="M0.500031 242.63L2.70283 245.565L4.17136 242.63L7.10842 245.565L11.514 242.63V245.565L15.9196 248.5V242.63L18.8567 238.228L20.3252 242.63V245.565L23.2623 242.63L25.4651 239.695L27.6679 238.228V232.358L29.8707 227.222L31.3392 238.228V244.098L32.8077 235.293L35.0105 239.695L36.4791 242.63V245.565L40.1504 232.358L42.3532 242.63V245.565L43.8217 242.63H46.7588V223.553L48.2273 215.482L50.4301 227.222L51.8986 220.618L53.3672 227.222L56.3042 223.553V230.157V235.293L59.2413 238.228V230.157V220.618L60.7098 215.482L63.6469 220.618L67.3182 232.358L70.2553 235.293L73.1923 232.358L74.6609 223.553V220.618L76.1294 227.222L77.5979 232.358L79.8007 219.151L81.2693 216.95L83.4721 220.618V238.228L87.8777 232.358L90.8147 223.553L93.0175 216.95L94.486 205.944L98.1574 215.482L100.36 227.222L102.563 205.944L104.766 227.222L106.234 215.482H109.171V211.814L110.64 205.944L112.843 209.612V216.95V222.086L115.78 225.021L117.983 232.358L120.185 227.222L121.654 209.612L123.122 220.618H126.059V215.482L128.997 213.281L131.199 211.814V208.145L133.402 205.944V201.541L134.871 197.139V193.47V191.269L138.542 199.34V183.198L140.745 178.796L142.948 173.66V180.997L144.416 189.068L147.353 183.198L148.822 193.47V201.541L151.025 208.145V215.482L152.126 213.648M153.227 211.814L152.126 213.648M152.126 213.648L155.43 219.151L156.164 213.648M156.899 208.145L156.164 213.648M156.164 213.648L159.101 219.151C159.101 220.129 159.101 222.379 159.101 223.553C159.101 224.727 159.101 228.445 159.101 230.157L161.304 232.358V235.293L163.507 239.695L165.71 232.358V228.689L167.913 235.293H170.85V239.695V245.565L173.052 244.098L175.255 232.358L178.192 239.695L179.661 230.157L183.332 235.293V225.021C184.066 224.042 185.535 221.792 185.535 220.618C185.535 219.444 186.514 215.482 187.004 213.648V209.612L188.472 211.814L191.409 219.151V193.47L193.612 199.34L195.08 204.476L197.283 199.34L199.486 203.009V195.672L201.689 191.269H206.094V197.139V203.009M206.094 204.476V203.009M206.094 203.009H211.234L212.703 191.269H215.64L217.843 193.47L219.311 173.66L222.248 186.133L224.451 163.388L227.388 158.985L228.857 154.583V149.447V143.577L233.262 149.447V135.506L236.199 140.642L238.402 128.902L240.605 135.506V143.577L241.339 150.181V154.583L245.011 153.115V165.589L246.479 178.796L247.948 154.583L252.353 204.476L256.025 189.068L259.696 213.648L262.633 163.388L267.038 158.985L271.444 225.021L273.647 193.47V208.145L275.115 213.648L278.052 213.281L280.255 215.482L281.724 197.139L284.661 211.814L286.864 195.672L288.332 239.695H291.269L293.472 226.488V245.565L297.143 247.033L300.815 228.689L304.486 245.565L307.423 234.559L311.829 228.689V244.098L316.234 239.695V226.488L320.64 233.092L325.045 226.488V239.695L327.983 247.033L329.451 228.689H332.388L333.857 239.695L336.794 209.612L338.262 223.553L340.465 217.683L341.934 220.618H344.136L347.073 209.612L348.542 217.683L350.745 230.891L354.416 215.482L358.822 217.683C359.556 212.547 361.171 203.009 361.759 205.944C362.346 208.879 363.472 212.303 363.962 213.648L366.899 205.944L372.038 213.648L379.381 208.145L381.584 215.482L385.99 213.648L388.192 213.281L390.395 209.612L391.864 197.139H394.801L397.004 154.583L399.206 213.281L402.878 160.453L406.549 173.66L408.018 167.056L410.955 173.66V182.465L413.157 186.133L416.094 178.796L419.032 149.447H422.703L427.843 120.831L432.248 139.175L434.451 158.985L436.654 151.648L440.325 150.181L441.794 158.985V136.973L444.731 139.175L446.934 132.571L448.402 140.642L451.339 109.825L452.808 145.044L455.745 109.825L457.213 135.506L460.885 122.299L463.087 145.044L465.29 112.76L469.696 103.956V158.985L471.899 135.506L474.101 150.181L476.304 108.358L478.507 115.695L479.976 132.571L481.444 135.506C482.178 124.011 483.794 100.874 484.381 100.287C484.969 99.7 487.563 92.216 488.787 88.5474L490.99 65.0681L494.661 73.8728L496.864 36.4527L499.066 79.7426L502.004 76.074V47.4586L506.409 41.5888V67.2693L507.878 70.9379C507.633 64.8235 507.584 53.0349 509.346 54.7959C511.108 56.5568 512.528 76.5631 513.018 86.3462L515.955 12.2397L518.892 43.79L520.36 25.4468L523.297 22.5119L525.5 0.500031"
              stroke="url(#paint0_linear_417_681)"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="paint0_linear_417_681"
                x1="525.5"
                y1="124.5"
                x2="0.500031"
                y2="124.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#FFFFFF" stopOpacity="0.5" />
                <stop offset="0.5" stopColor="#FFFFFF" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.17" />
              </linearGradient>
            </defs>
          </motion.svg>
        </div>
      </motion.div>
    </div>
  );
};

export default Announcement;
