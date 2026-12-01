"use client";
// Воробей Ілля, група IT-31

import { useActionState } from "react";
import { registerCourse, type FormState } from "@/app/actions";

export default function RequestForm({ defaultCourse }: { defaultCourse: string }) {
  const initialState: FormState = {
    success: false,
    message: "",
    errors: {},
    values: { name: "", email: "", course: defaultCourse },
  };
  const [state, formAction, pending] = useActionState(registerCourse, initialState);

  if (state.success) {
    return (
      <div className="success" role="status">
        <h2>Реєстрацію прийнято</h2>
        <p>{state.message}</p>
        <a className="button" href="/form">Нова реєстрація</a>
      </div>
    );
  }

  return (
    // noValidate вимикає перевірку браузера, щоб було видно перевірку на сервері
    <form className="form" action={formAction} noValidate>
      {state.message && <p className="error" role="alert">{state.message}</p>}

      <label>
        Ім'я
        <input type="text" name="name" defaultValue={state.values.name} />
        {state.errors.name && <span className="error">{state.errors.name}</span>}
      </label>

      <label>
        Email
        <input type="email" name="email" defaultValue={state.values.email} />
        {state.errors.email && <span className="error">{state.errors.email}</span>}
      </label>

      <label>
        Назва курсу
        <input type="text" name="course" defaultValue={state.values.course} />
        {state.errors.course && <span className="error">{state.errors.course}</span>}
      </label>

      <button className="button" type="submit" disabled={pending}>
        {pending ? "Надсилання..." : "Зареєструватися"}
      </button>
    </form>
  );
}
