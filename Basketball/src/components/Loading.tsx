import React from "react";
import { Icon, X } from "lucide-react";
import { basketball } from "@lucide/lab";
import { motion } from "motion/react";

const ease: any = [0.22, 1, 0.36, 1]; // 🔥 cinematic cubic-bezier
const Logo = () => (
  <motion.div
    className="flex flex-col items-center"
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 1.2, ease }}
  >
    <Icon size={200} strokeWidth={0.5} iconNode={basketball} />
    <h1 className="mt-5 text-5xl tracking-widest">SPALDING</h1>
  </motion.div>
);

const Loading = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center font-display"
      initial={{ scale: 1 }}
      animate={{ scale: 1.05 }}
      transition={{ duration: 0.6, delay: 3.6, ease }}
    >
      <div className="fixed inset-0 z-10  overflow-hidden">
        {/* TOP HALF */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1/2 overflow-hidden flex items-end justify-center bg-black"
          initial={{ y: 0 }}
          animate={{ y: "-100%" }}
          transition={{ duration: 1.2, delay: 4.2, ease: ease }}
        >
          <div className="translate-y-1/2">
            <Logo />
          </div>
        </motion.div>

        {/* BOTTOM HALF */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden flex items-start justify-center bg-black"
          initial={{ y: 0 }}
          animate={{ y: "100%" }}
          transition={{ duration: 1.2, delay: 4.3, ease: ease }}
        >
          <div className="-translate-y-1/2">
            <Logo />
          </div>
        </motion.div>
      </div>
      {/* Bottom Right Text */}
      <motion.div
        className="absolute z-20 bottom-6 right-6 text-white text-2xl tracking-wide"
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: "200%", opacity: 0 }}
        transition={{ duration: 0.8, delay: 4, ease: ease }}
      >
        <div className="window flex-row flex gap-10 text-4xl h-20 justify-center content-center overflow-hidden ">
          <motion.div
            className=""
            initial={{ y: 100 }}
            animate={{ y: 12 }}
            transition={{ duration: 1, ease: ease, delay: 3 }}
          >
            1
          </motion.div>
          <div>
            <motion.div
              className="flex flex-col items-center gap-2 text-white"
              initial={{ y: 100 }}
              // animate={{ y: -470 }}
              // transition={{ duration: 3, ease: "easeOut", delay: 0.3 }}
              animate={{
                y: [0, -400, -470], // keyframes
              }}
              transition={{
                times: [0, 0.8, 1],
                duration: 3,
                ease: ease,
              }}
            >
              <span>0</span>
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
              <span>6</span>
              <span>7</span>
              <span>8</span>
              <span>9</span>
              <span>0</span>
            </motion.div>
          </div>
          <div>
            <motion.div
              className="flex flex-col items-center gap-2 text-white"
              initial={{ y: 100 }}
              // animate={{ y: -470 }}
              // transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
              animate={{
                y: [0, -400, -470], // keyframes
              }}
              transition={{
                times: [0, 0.8, 1],
                duration: 2,
                ease: "easeOut",
              }}
            >
              <span>0</span>
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
              <span>6</span>
              <span>7</span>
              <span>8</span>
              <span>9</span>
              <span>0</span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Loading;
