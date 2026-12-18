import PageHeaderSection from "./careers/PageHeaderSection";
import OpenRolesSection from "../../../shared/components/OpenRolesSection";
import { openRoles } from "./careers/data";
import { ACCENT_CLASS } from "../headingStyles";
import useDocumentMeta from "../../../shared/hooks/useDocumentMeta";

const Careers = () => {
  useDocumentMeta(
    "Careers | DigiConnect",
    "We take on a limited number of engagements at a time, which shapes how we hire more than anything else does."
  );

  return (
    <>
      <PageHeaderSection />
      <OpenRolesSection openRoles={openRoles} accentClass={ACCENT_CLASS} />
    </>
  );
};

export default Careers;
