import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeIn } from "../../shared/variants";
import {
  STEP,
  centerTrigger,
  groupContainer,
} from "../../shared/motionConfig";
import ContactForm from "../../shared/components/ContactForm";
import { ACCENT_CLASS, apply } from "./data";
import { submitApplication } from "./submitApplication";

const ApplySection = () => {
  const { hash } = useLocation();
  const trackFromHash = apply.tracks.find((track) => `#${track.id}` === hash);
  const [activeId, setActiveId] = useState(
    () => trackFromHash?.id ?? apply.tracks[0].id,
  );

  useEffect(() => {
    if (trackFromHash) setActiveId(trackFromHash.id);
  }, [trackFromHash]);
  const active = apply.tracks.find((track) => track.id === activeId);

  return (
    <section id="apply" className="relative bg-white py-16 md:py-24 scroll-mt-24">
      {apply.tracks.map((track) => (
        <span
          key={track.id}
          id={track.id}
          className="absolute top-16 md:top-24"
          aria-hidden="true"
        />
      ))}
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <motion.div variants={groupContainer} {...centerTrigger}>
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
            <motion.h2
              variants={fadeIn("up", 0)}
              className="text-3xl font-semibold leading-[1.1] tracking-tight text-neutral-800 sm:text-4xl md:text-5xl"
            >
              {apply.headingLead}
              <span className={ACCENT_CLASS}>{apply.headingAccent}</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", STEP)}
              className="text-sm leading-relaxed text-neutral-600 sm:text-base"
            >
              {apply.intro}
            </motion.p>
          </div>
  
          <motion.div
            variants={fadeIn("up", STEP * 2)}
            className="mt-10 flex justify-center md:mt-12"
          >
            <div
              role="tablist"
              aria-label="Application type"
              className="inline-flex rounded-full border border-neutral-200 bg-neutral-50 p-1"
            >
              {apply.tracks.map((track) => {
                const selected = track.id === activeId;
                return (
                  <button
                    key={track.id}
                    id={`apply-tab-${track.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`apply-panel-${track.id}`}
                    onClick={() => setActiveId(track.id)}
                    className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
                      selected
                        ? "bg-neutral-900 text-white"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    {track.tab}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn("up", STEP * 3)}
            className="mx-auto mt-10 max-w-4xl border-t border-neutral-300 pt-10 md:mt-12 md:pt-12"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`apply-panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`apply-tab-${active.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-10 md:grid-cols-[13rem_1fr] md:gap-10"
              >
                <div>
                  <span className="text-sm font-medium text-red-600">
                    {active.tab}
                  </span>
                  <h3 className="mt-3 text-lg font-medium text-neutral-900">
                    {active.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {active.body}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2 md:mt-6 md:flex-col md:flex-nowrap md:gap-0 md:divide-y md:divide-neutral-200 md:border-y md:border-neutral-200">
                    {active.options.map((option) => (
                      <li
                        key={option.label}
                        className="inline-flex items-baseline gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 md:flex md:justify-between md:gap-3 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-3"
                      >
                        <span className="text-sm font-medium text-neutral-800">
                          {option.label}
                        </span>
                        {option.detail && (
                          <span className="text-xs text-neutral-500">
                            {option.detail}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                  {active.note && (
                    <p className="mt-3 text-xs text-neutral-500">{active.note}</p>
                  )}
                </div>
  
                <ContactForm
                  idPrefix={`apply-${active.id}`}
                  fields={active.fields}
                  submitLabel={active.submitLabel}
                  submitAdornment={
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  }
                  onSubmit={(values) =>
                    submitApplication({
                      kind: active.kind,
                      subject: active.subject(values),
                      fields: active.fields,
                      values,
                    })
                  }
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ApplySection;
