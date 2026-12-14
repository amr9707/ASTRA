import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CONTACT_SUBJECTS } from "../../data/about.jsx";
import validateContact, { EMPTY_CONTACT } from "../../utils/validateContact.js";
import { ChevronDownIcon } from "../Icons.jsx";

const FIELD_ORDER = ["name", "email", "subject", "message"];

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[15px] font-bold mb-2">
        {label} <span className="text-gold">*</span>
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[12px] text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_CONTACT);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  function handleChange(event) {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    setSubmitted(false);
    // Once a field shows an error, re-check it live as the user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateContact(next)[name] }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);

    const firstInvalid = FIELD_ORDER.find((key) => found[key]);
    if (firstInvalid) {
      formRef.current?.elements[firstInvalid]?.focus();
      return;
    }

    // No backend yet: the message is only accepted locally.
    setValues(EMPTY_CONTACT);
    setSubmitted(true);
  }

  // Shared accessibility props for each input
  const a11y = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    "aria-invalid": errors[name] ? "true" : "false",
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <div
      id="contact"
      className="glass rounded-2xl border border-white/5 px-5 md:px-10 pt-8 md:pt-10 pb-8 md:pb-10"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-3 text-[22px] md:text-[28px] font-extrabold">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />
          استمارة التواصل المباشر
        </h2>
        <span
          className="hidden sm:inline font-mono text-[12px] text-white/45"
          dir="ltr"
        >
          COMMS_LINK // UPLINK
        </span>
      </div>
      <p className="mt-4 text-[14px] leading-[1.9] text-white/65">
        يسر فريق العمل استقبال ملاحظاتكم الأكاديمية واستفساراتكم حول المشروع
        الفلكي. املأ النموذج أدناه لبث رسالتك مباشرة إلى خادم المنصة.
      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="mt-7 space-y-5"
        noValidate
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field id="name" label="الاسم الكامل" error={errors.name}>
            <input
              {...a11y("name")}
              type="text"
              className="field"
              placeholder="مثال: د. إبراهيم الفلكي"
              autoComplete="name"
            />
          </Field>
          <Field id="email" label="البريد الإلكتروني" error={errors.email}>
            <input
              {...a11y("email")}
              type="email"
              dir="ltr"
              className="field font-mono"
              placeholder="astro.explorer@example.edu"
              autoComplete="email"
            />
          </Field>
        </div>

        <Field id="subject" label="موضوع الرسالة" error={errors.subject}>
          <div className="relative">
            <select {...a11y("subject")} className="field pl-10 cursor-pointer">
              <option value="" disabled>
                اختر موضوع الاستفسار أو الملاحظة
              </option>
              {CONTACT_SUBJECTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-white/60" />
          </div>
        </Field>

        <Field
          id="message"
          label="نص الرسالة أو الاستفسار الفلكي"
          error={errors.message}
        >
          <textarea
            {...a11y("message")}
            rows={6}
            className="field resize-y"
            placeholder="اكتب رسالتك، ملاحظاتك العلمية، أو انطباعك عن المنصة هنا..."
          />
        </Field>

        <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-white/50">
            <Link to="/" className="hover:text-white">
              الرئيسية
            </Link>
            <span>/</span>
            <span>عن المشروع</span>
            <span>/</span>
            <span className="font-bold text-cyan-300">من نحن وتواصل معنا</span>
          </div>
          <button
            type="submit"
            className="flex items-center justify-center gap-3 px-8 md:px-12 py-3.5 rounded-lg bg-gradient-to-b from-[#e0ad62] to-[#c9934a] text-[#1e1406] text-[17px] md:text-[19px] font-bold shadow-[0_6px_24px_rgba(201,147,74,.3)] hover:brightness-110 transition"
          >
            تحقّق من الرسالة
            <span aria-hidden="true">🚀</span>
          </button>
        </div>

        {submitted && (
          <div
            className="rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-4 py-3 text-[14px] text-cyan-100"
            role="status"
          >
            البيانات صحيحة. هذا نموذج تجريبي ولا يرسل الرسائل.
          </div>
        )}
      </form>
    </div>
  );
}
