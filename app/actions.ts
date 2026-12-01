"use server";
// Воробей Ілля, група IT-31

export type FormValues = { name: string; email: string; course: string };

export type FormState = {
  success: boolean;
  message: string;
  errors: Partial<FormValues>;
  values: FormValues;
};

export async function registerCourse(
  _previousState: FormState,
  formData: FormData
): Promise<FormState> {
  const read = (key: string) => String(formData.get(key) ?? "").trim();
  const values = { name: read("name"), email: read("email"), course: read("course") };
  const errors: Partial<FormValues> = {};

  // Ім'я: 2-50 символів, літери, пробіли, апостроф, дефіс
  if (!/^\p{L}[\p{L} '’ʼ-]{1,49}$/u.test(values.name)) {
    errors.name = "Введіть ім'я: від 2 до 50 літер.";
  }
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(values.email)) {
    errors.email = "Введіть правильну email-адресу.";
  }
  if (values.course.length < 3 || values.course.length > 150) {
    errors.course = "Вкажіть назву курсу: від 3 до 150 символів.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, message: "Виправте помилки у формі.", errors, values };
  }

  return {
    success: true,
    message: `${values.name}, вас зареєстровано на курс «${values.course}». Email: ${values.email}`,
    errors: {},
    values,
  };
}
