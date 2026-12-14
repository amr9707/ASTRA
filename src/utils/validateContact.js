const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const EMPTY_CONTACT = { name: '', email: '', subject: '', message: '' };

/**
 * Validates the contact form values.
 * Returns an object with an Arabic error message for each invalid field
 * (an empty object means the form is valid).
 */
export default function validateContact(values) {
  const errors = {};

  if (values.name.trim().length < 3) {
    errors.name = 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل).';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'يرجى إدخال بريد إلكتروني صحيح.';
  }
  if (!values.subject) {
    errors.subject = 'يرجى اختيار موضوع الرسالة.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'يرجى كتابة رسالة لا تقل عن 10 أحرف.';
  }

  return errors;
}
