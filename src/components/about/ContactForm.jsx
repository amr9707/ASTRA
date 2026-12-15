import { useRef, useState } from 'react';
import { CONTACT_SUBJECTS } from '../../data/about.jsx';
import validateContact, { EMPTY_CONTACT } from '../../utils/validateContact.js';
import { ChevronDownIcon } from '../Icons.jsx';

const FIELD_ORDER = ['name', 'email', 'subject', 'message'];

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[15px] font-bold mb-2">
        {label} <span className="text-gold-bright">*</span>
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
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <section id="contact" className="mt-16 scroll-mt-24 rounded-xl border border-white/10 bg-ink-navy p-6 md:p-10">
      <h2 className="text-[28px] md:text-[34px] font-extrabold">تواصل معنا</h2>
      <p className="mt-3 text-[15px] leading-[1.9] text-white/70">
        يسعدنا استقبال ملاحظاتكم واستفساراتكم حول المشروع. املأ النموذج وسنرد عليك في أقرب وقت.
      </p>

      <form ref={formRef} onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field id="name" label="الاسم الكامل" error={errors.name}>
            <input {...a11y('name')} type="text" className="field" placeholder="اكتب اسمك" autoComplete="name" />
          </Field>
          <Field id="email" label="البريد الإلكتروني" error={errors.email}>
            <input
              {...a11y('email')}
              type="email"
              dir="ltr"
              className="field font-mono"
              placeholder="name@example.com"
              autoComplete="email"
            />
          </Field>
        </div>

        <Field id="subject" label="موضوع الرسالة" error={errors.subject}>
          <div className="relative">
            <select {...a11y('subject')} className="field pl-10 cursor-pointer">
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

        <Field id="message" label="نص الرسالة" error={errors.message}>
          <textarea
            {...a11y('message')}
            rows={5}
            className="field resize-y"
            placeholder="اكتب رسالتك هنا..."
          />
        </Field>

        <button
          type="submit"
          className="w-full sm:w-auto rounded-lg bg-gold-bright px-10 py-3 text-[16px] font-bold text-black hover:brightness-110 transition"
        >
          تحقّق من الرسالة
        </button>

        {submitted && (
          <div className="rounded-lg border border-gold-bright/30 bg-gold-bright/10 px-4 py-3 text-[14px] text-white" role="status">
            البيانات صحيحة. هذا نموذج تجريبي ولا يرسل الرسائل.
          </div>
        )}
      </form>
    </section>
  );
}
