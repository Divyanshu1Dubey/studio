'use client';

import { motion } from 'framer-motion';

const SvgIcon = () => (
  <motion.svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 250 250"
    className="w-14 h-14"
    initial="hidden"
    animate="visible"
  >
    <motion.path
      d="M128.3,97.1c0,0-23.2-22.3-23.2-39.7c0-10.8,8.8-19.6,19.6-19.6s19.6,8.8,19.6,19.6 C144.3,74.8,128.3,97.1,128.3,97.1z"
      fill="#4CAF50"
      variants={{
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
          pathLength: 1,
          opacity: 1,
          transition: { duration: 1, ease: "easeInOut" },
        },
      }}
    />
    <motion.path
      d="M93.9,130.4c0,0-29.3,1.3-43,15.8c-10.7,11.3-13.9,27-7.6,39.3c6.3,12.3,19.4,19.9,33,19.9 c20,0,36.2-16.2,36.2-36.2V130.4z"
      fill="#8D6E63"
      variants={{
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
          pathLength: 1,
          opacity: 1,
          transition: { duration: 1, ease: "easeInOut", delay: 0.5 },
        },
      }}
    />
    <motion.path
      d="M124.9,169.4v-75c0-2.8-2.2-5-5-5s-5,2.2-5,5v110.1c0,11.3-9.2,20.5-20.5,20.5s-20.5-9.2-20.5-20.5 c0-2.8-2.2-5-5-5s-5,2.2-5,5c0,16.8,13.7,30.5,30.5,30.5S124.9,186.2,124.9,169.4z"
      fill="#4CAF50"
      variants={{
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
          pathLength: 1,
          opacity: 1,
          transition: { duration: 1.5, ease: "easeInOut", delay: 1 },
        },
      }}
    />
  </motion.svg>
);

const Logo = () => {
  return (
    <div className="flex items-center justify-center">
      <SvgIcon />
    </div>
  );
};

export default Logo;
