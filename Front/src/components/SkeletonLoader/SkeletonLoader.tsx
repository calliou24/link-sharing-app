import { HTMLMotionProps, motion } from "motion/react";

const SkeletonLoader = (componentProps: HTMLMotionProps<"div">) => {
  return (
    <motion.div
      initial={{
        backgroundColor: "#f3f3f3",
      }}
      // animate={{
      //   backgroundColor: "#e2e2e2",
      // }}
      // transition={{
      //   duration: 3,
      //   repeat: Infinity,
      //   repeatType: "reverse",
      //   ease: "easeInOut",
      // }}
      {...componentProps}
    />
  );
};

export default SkeletonLoader;
