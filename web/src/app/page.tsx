"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error, count } = await supabase
        .from("animals")
        .select("*", { count: "exact", head: true });
      if (!active) return;
      if (error) {
        console.error(error);
        setCount(null);
      } else {
        setCount(count ?? 0);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold">
        Connexion Supabase <span className="align-middle ml-2">✅</span>
      </h1>
      <p className="mt-6 text-lg">
        Nombre d’animaux en base : <strong>{count ?? 0}</strong>
      </p>
      <p className="mt-2 text-slate-500 text-sm">
        (0 est normal si la table est vide)
      </p>
    </section>
  );
}
