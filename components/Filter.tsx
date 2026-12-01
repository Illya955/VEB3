"use client";
// Воробей Ілля, група IT-31

import { useState } from "react";
import Link from "next/link";
import type { Course } from "@/lib/courses";

export default function Filter({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  // userId з API умовно використовується як номер напряму
  const categories = [...new Set(courses.map((course) => course.userId))];

  const filtered = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (category === "all" || course.userId === Number(category))
  );

  return (
    <>
      <div className="filters">
        <input
          type="search"
          aria-label="Пошук за назвою"
          placeholder="Пошук за назвою..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          aria-label="Напрям"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">Усі напрями</option>
          {categories.map((id) => (
            <option key={id} value={id}>Напрям {id}</option>
          ))}
        </select>
      </div>

      <p>Знайдено курсів: {filtered.length}</p>

      <ul className="grid">
        {filtered.map((course) => (
          <li className="card" key={course.id}>
            <h2>{course.title}</h2>
            <small>Напрям {course.userId}</small>
            <p>{course.body}</p>
            <Link
              className="button"
              href={{ pathname: "/form", query: { course: course.title } }}
            >
              Зареєструватися
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
