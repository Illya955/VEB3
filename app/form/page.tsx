// Воробей Ілля, група IT-31
import RequestForm from "@/components/RequestForm";

export default async function FormPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string | string[] }>;
}) {
  const { course } = await searchParams;
  const defaultCourse = typeof course === "string" ? course : "";

  return (
    <>
      <h1>Реєстрація на курс</h1>
      <RequestForm key={defaultCourse} defaultCourse={defaultCourse} />
    </>
  );
}
