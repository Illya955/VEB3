// Воробей Ілля, група IT-31
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <h1>Онлайн-курси</h1>
      <p>Оберіть курс у каталозі та зареєструйтеся на нього.</p>
      <p>Підсумкова практична робота з Next.js, варіант 3. Виконав: Воробей Ілля, IT-31.</p>
      <Link className="button" href="/catalog">Перейти до каталогу</Link>
    </>
  );
}
