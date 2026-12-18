import { useState } from "react";
import { motion } from "framer-motion";
import SelectField from "./SelectField";
import { fadeIn } from "../variants";
import { centerTrigger, groupContainer } from "../motionConfig";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneDigits = (value) => value.replace(/\D/g, "").length;

// The whole form, submit row included, shares one trigger on the <form> and
// cascades field by field. Giving the submit row its own trigger made it wait
// until it reached mid-screen, well after the fields above it. Kept short so
// the form is usable almost immediately.
const FIELD_STEP = 0.06;

const baseField =
  "w-full rounded-lg border bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none";

const ContactForm = ({
  idPrefix,
  fields,
  submitLabel = "Send message",
  notice = "Contact submission will be available soon.",
  errorNotice = "Something went wrong sending that. Please try again.",
  onSubmit,
  submitAdornment = null,
}) => {
  const emptyValues = () =>
    Object.fromEntries(fields.map((field) => [field.name, ""]));
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
    setSubmitted(false);
    setStatus((prev) =>
      prev.state === "idle" ? prev : { state: "idle", message: "" },
    );
  };

  const validate = () => {
    const nextErrors = {};

    fields.forEach((field) => {
      const value = values[field.name].trim();

      if (field.required && !value) {
        nextErrors[field.name] = `${field.label} is required.`;
        return;
      }

      if (field.type === "email" && value && !emailPattern.test(value)) {
        nextErrors[field.name] = "Enter a valid email address.";
      }

      if (field.type === "tel" && value) {
        const digits = phoneDigits(value);
        if (digits < 7 || digits > 15) {
          nextErrors[field.name] = "Enter a valid phone number.";
        }
      }
    });

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.state === "sending") return;

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    if (onSubmit) {
      setStatus({ state: "sending", message: "" });
      try {
        const result = await onSubmit(values);
        setStatus({ state: "sent", message: result?.message || "" });
        if (result?.reset) setValues(emptyValues());
      } catch {
        setStatus({ state: "error", message: errorNotice });
      }
      return;
    }

    setSubmitted(true);
  };

  const statusMessage = onSubmit ? status.message : submitted ? notice : "";

  return (
    <motion.form
      variants={groupContainer}
      {...centerTrigger}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-6"
    >
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
        {fields.map((field, index) => {
          const id = `${idPrefix}-${field.name}`;
          const errorId = `${id}-error`;
          const hasError = Boolean(errors[field.name]);
          const control = `${baseField} ${
            hasError
              ? "border-red-500 focus:border-red-500"
              : "border-neutral-200 hover:border-neutral-300 focus:border-neutral-900"
          }`;

          return (
            <motion.div
              key={field.name}
              variants={fadeIn("up", index * FIELD_STEP)}
              className={`flex flex-col gap-2 ${field.full ? "sm:col-span-2" : ""}`}
            >
              <label
                htmlFor={id}
                className="text-xs font-medium text-neutral-700"
              >
                {field.label}
                {field.required && (
                  <span className="ml-1 text-neutral-400" aria-hidden="true">
                    *
                  </span>
                )}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  id={id}
                  name={field.name}
                  rows={5}
                  value={values[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  aria-required={field.required || undefined}
                  aria-invalid={hasError || undefined}
                  aria-describedby={hasError ? errorId : undefined}
                  className={`${control} resize-y`}
                />
              ) : field.type === "select" ? (
                <SelectField
                  id={id}
                  name={field.name}
                  value={values[field.name]}
                  options={field.options}
                  placeholder={field.placeholder || "Select one"}
                  onChange={handleChange}
                  required={field.required}
                  invalid={hasError}
                  describedBy={hasError ? errorId : undefined}
                  className={control}
                />
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type || "text"}
                  value={values[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  inputMode={field.inputMode}
                  aria-required={field.required || undefined}
                  aria-invalid={hasError || undefined}
                  aria-describedby={hasError ? errorId : undefined}
                  className={control}
                />
              )}

              {hasError && (
                <p id={errorId} className="text-xs text-red-600">
                  {errors[field.name]}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>

      <motion.div
        variants={fadeIn("up", fields.length * FIELD_STEP)}
        className="flex flex-col gap-4 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-wait disabled:bg-red-400"
        >
          {status.state === "sending" ? "Sending" : submitLabel}
          {submitAdornment}
        </button>

        <p className="text-xs text-neutral-500">
          <span className="text-neutral-400">*</span> Required
        </p>
      </motion.div>

      <p
        role="status"
        aria-live="polite"
        className={`min-h-5 text-sm ${
          status.state === "error" ? "text-red-600" : "text-neutral-600"
        }`}
      >
        {statusMessage}
      </p>
    </motion.form>
  );
};

export default ContactForm;
