import HeroSection from "./careers/HeroSection";
import WhyJoinSection from "./careers/WhyJoinSection";
import ApplySection from "./careers/ApplySection";
import useDocumentMeta from "../shared/hooks/useDocumentMeta";

const Careers = () => {
  useDocumentMeta(
    "Careers | JMonkDevops",
    "One small team builds and runs DigiConnect, SkillConnect, and EduConnect. Apply for a job or an internship with the team."
  );

  return (
    <>
      <HeroSection />
      <WhyJoinSection />
      <ApplySection />
    </>
  );
};

export default Careers;
