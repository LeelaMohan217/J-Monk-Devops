import emailjs from "emailjs-com";
import { contactEmailJs } from "../../shared/emailjsConfig";
import { applicationEmail } from "./data";

const SUCCESS = {
  reset: true,
  message: "Thanks, your application is in. We will be in touch by email.",
};

const hasCareersTemplate = () =>
  Boolean(
    applicationEmail.serviceId &&
      applicationEmail.templateId &&
      applicationEmail.publicKey,
  );

const toLines = (fields, values) =>
  fields
    .map((field) => `${field.label}: ${values[field.name].trim()}`)
    .join("\n");

export const submitApplication = async ({ kind, subject, fields, values }) => {
  const details = toLines(fields, values);

  if (hasCareersTemplate()) {
    await emailjs.send(
      applicationEmail.serviceId,
      applicationEmail.templateId,
      {
        application_type: kind,
        subject,
        name: values.name,
        email: values.email,
        phone: values.phone,
        details,
      },
      applicationEmail.publicKey,
    );
    return SUCCESS;
  }

  // No careers template yet, so go through DigiConnect's contact template.
  // Every answer, labelled, is in the message body; the phone number also
  // fills the template's company slot so it shows near the top.
  await emailjs.send(
    contactEmailJs.serviceId,
    contactEmailJs.templateId,
    {
      firstName: values.name,
      lastName: "",
      email: values.email,
      subject,
      company: values.phone,
      message: `${kind} application from the JMonkDevops careers page\n\n${details}`,
    },
    contactEmailJs.publicKey,
  );
  return SUCCESS;
};
