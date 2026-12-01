// Воробей Ілля, група IT-31
export type Course = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export async function getCourses(): Promise<Course[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    // Кешування: дані оновлюються не частіше ніж раз на годину
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Не вдалося отримати курси (код ${response.status})`);
  }

  return response.json();
}
