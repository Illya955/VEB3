// Воробей Ілля, група IT-31
import Filter from "@/components/Filter";
import { getCourses } from "@/lib/courses";

// Server Component: дані отримуються на сервері
export default async function CatalogPage() {
  const courses = await getCourses();

  return (
    <>
      <h1>Каталог курсів</h1>
      <Filter courses={courses} />
    </>
  );
}
