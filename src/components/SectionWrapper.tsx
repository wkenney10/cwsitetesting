"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  background?: "cream" | "white" | "purple" | "gold";
}

export default function SectionWrapper({
  id,
  className,
  children,
  background = "white",
}: SectionWrapperProps) {
  const bgClasses = {
    cream: "bg-cream",
    white: "bg-white",
    purple: "bg-purple text-white",
    gold: "bg-gold",
  };

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={clsx("section-padding", bgClasses[background], className)}
    >
      <div className="container-max">{children}</div>
    </motion.section>
  );
}
