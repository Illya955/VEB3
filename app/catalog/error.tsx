"use client";
// Воробей Ілля, група IT-31

import { startTransition } from "react";
import { useRouter } from "next/navigation";

export default function CatalogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  function retry() {
    startTransition(() => {
      router.refresh(); // повторний запит даних на сервері
      reset(); // повторне відображення сегмента
    });
  }

  return (
    <div role="alert">
      <h2>Не вдалося завантажити каталог</h2>
      <p>{error.message}</p>
      <button className="button" onClick={retry}>Спробувати ще раз</button>
    </div>
  );
}
