import bannerImage from "./assets/careers-banner.webp";
import whyJoinImage from "./assets/careers-why-join.webp";

export const ACCENT_CLASS = "font-['Playfair_Display',serif] text-red-600 italic";

export const hero = {
  heading: "Careers at JMonkDevops",
  image: bannerImage,
  imageAlt: "A small team gathered around a laptop talking through a project",
  lead: "At JMonkDevops we build software that helps local businesses go digital, gives students practical skills, and guides people toward opportunities abroad. We are always glad to hear from people who want their work to make a real difference, and we take on interns from students and freshers who want to learn by building.",
};

export const whyJoin = {
  headingLead: "Why work ",
  headingAccent: "with us?",
  image: whyJoinImage,
  imageAlt: "Colleagues talking through an idea around a table",
  items: [
    {
      title: "Work that reaches real people",
      body: "Everything we build runs on DigiConnect, SkillConnect, or EduConnect, and gets used by shop owners, students, and families every day.",
    },
    {
      title: "Three platforms, one team",
      body: "You will not be boxed into a single product. People here move between all three platforms as the work needs them.",
    },
    {
      title: "Room to grow",
      body: "We are small, so you get real ownership early, and you learn by shipping alongside people who will review your work properly.",
    },
    {
      title: "Flexible about where you work",
      body: "Remote, hybrid, or in the office. What matters to us is what you build, not where you sit while you build it.",
    },
  ],
};

// Optional dedicated EmailJS template for applications. While any of these is
// empty, the forms send through DigiConnect's contact template instead (see
// src/shared/emailjsConfig.js). A careers template receives:
// application_type, subject, name, email, phone, details.
export const applicationEmail = {
  serviceId: "",
  templateId: "",
  publicKey: "",
};

const nameField = {
  name: "name",
  label: "Full name",
  required: true,
  placeholder: "Your full name",
  autoComplete: "name",
};

const contactFields = [
  { ...nameField, full: true },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Phone number",
    type: "tel",
    required: true,
    placeholder: "+91 98765 43210",
    autoComplete: "tel",
    inputMode: "tel",
  },
];

const aboutField = {
  name: "about",
  label: "About you",
  type: "textarea",
  required: true,
  full: true,
  placeholder:
    "A few lines on who you are, what you have worked on, and what you would like to do with us.",
};

export const apply = {
  headingLead: "Join our ",
  headingAccent: "growing team.",
  intro:
    "We are not hiring for set roles right now, but we always want to hear from good people. Pick what fits you, tell us a little about yourself, and we will reach out when something lines up.",
  tracks: [
    {
      id: "jobs",
      tab: "Jobs",
      kind: "Job",
      title: "Work with us",
      body: "For people who want to join the team, whether that is every day, a few days a week, or project by project.",
      options: [
        { label: "Full time" },
        { label: "Part time" },
        { label: "Freelance" },
      ],
      subject: (values) => `Job application: ${values.jobType} (${values.name})`,
      submitLabel: "Send application",
      fields: [
        nameField,
        ...contactFields.slice(1),
        {
          name: "jobType",
          label: "Type of work",
          type: "select",
          required: true,
          placeholder: "Choose one",
          options: ["Full time", "Part time", "Freelance"],
        },
        aboutField,
      ],
    },
    {
      id: "internships",
      tab: "Internships",
      kind: "Internship",
      title: "Learn with us",
      body: "For students and freshers who want real work on live products, with someone to guide them through it.",
      options: [{ label: "Technical" }, { label: "Non technical" }],
      note: "Both tracks run for 3 or 6 months.",
      subject: (values) =>
        `Internship application: ${values.track}, ${values.duration} (${values.name})`,
      submitLabel: "Apply for internship",
      fields: [
        ...contactFields,
        {
          name: "track",
          label: "Internship track",
          type: "select",
          required: true,
          placeholder: "Choose one",
          options: ["Technical", "Non technical"],
        },
        {
          name: "duration",
          label: "Duration",
          type: "select",
          required: true,
          placeholder: "Choose one",
          options: ["3 months", "6 months"],
        },
        aboutField,
      ],
    },
  ],
};
