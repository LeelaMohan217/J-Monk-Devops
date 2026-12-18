import { motion } from "framer-motion";
import { fadeIn } from "../../shared/variants";
import { STEP } from "../../shared/motionConfig";
import { PAGE_HEADING_SIZE } from "../../shared/headingSizes";
import { hero } from "./data";

const HeroSection = () => {
  return (
    <section className="bg-white pt-24 pb-16 md:pt-28 md:pb-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <motion.h1
          variants={fadeIn("up", 0)}
          initial="hidden"
          animate="show"
          className={`font-semibold text-black ${PAGE_HEADING_SIZE}`}
        >
          {hero.heading}
        </motion.h1>

        <motion.div
          variants={fadeIn("up", STEP)}
          initial="hidden"
          animate="show"
          className="mt-8 overflow-hidden md:mt-12"
        >
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width="1200"
            height="800"
            className="aspect-[4/3] w-full object-cover object-[center_35%] sm:aspect-[16/7] lg:aspect-[16/5]"
          />
        </motion.div>

        <div className="mt-8 grid md:mt-12 lg:grid-cols-2 lg:gap-16">
          <motion.p
            variants={fadeIn("up", STEP * 2)}
            initial="hidden"
            animate="show"
            className="text-base leading-relaxed text-neutral-600 lg:col-start-2"
          >
            {hero.lead}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
