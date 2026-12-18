import { motion } from "framer-motion";
import { fadeIn } from "../../shared/variants";
import { centerTrigger } from "../../shared/motionConfig";
import { ACCENT_CLASS, whyJoin } from "./data";

const WhyJoinSection = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <motion.h2
          variants={fadeIn("up", 0)}
          {...centerTrigger}
          className="text-3xl font-semibold leading-[1.1] tracking-tight text-neutral-800 sm:text-4xl md:text-5xl"
        >
          {whyJoin.headingLead}
          <span className={ACCENT_CLASS}>{whyJoin.headingAccent}</span>
        </motion.h2>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={fadeIn("up", 0)}
            {...centerTrigger}
            className="overflow-hidden lg:sticky lg:top-28 lg:self-start"
          >
            <img
              src={whyJoin.image}
              alt={whyJoin.imageAlt}
              width="1824"
              height="1120"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </motion.div>

          <ol className="flex flex-col gap-10 md:gap-12">
            {whyJoin.items.map((item, index) => (
              <motion.li
                key={item.title}
                variants={fadeIn("up", 0)}
                {...centerTrigger}
              >
                <span className="block text-3xl font-light tracking-tight text-red-600 md:text-4xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-medium text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 md:text-base">
                  {item.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default WhyJoinSection;
