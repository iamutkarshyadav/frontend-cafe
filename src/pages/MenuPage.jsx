import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { useCartStore } from "../store/useCartStore";
import PublicShell from "../components/PublicShell";
import { fadeIn, slideUp, staggerContainer } from "../animations/variants";
import { formatINR } from "../utils/currency";

export default function MenuPage() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const add = useCartStore((s) => s.add);

  useEffect(() => {
    let mounted = true;
    Promise.all([api.get("/api/menu"), api.get("/api/categories")])
      .then(([mi, cats]) => {
        if (mounted) {
          setItems(mi.data);
          setCategories(cats.data);
          setLoading(false);
        }
      })
      .catch((e) => {
        setError(e?.response?.data?.message || "Failed to load menu");
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const grouped = useMemo(() => {
    const map = new Map();
    const order = categories.map((c) => c.name);
    for (const it of items) {
      const key = it.category || "General";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(it);
    }
    // Ensure "General" at the end if present
    const keys = Array.from(map.keys());
    keys.sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      if (a === "General" && b !== "General") return 1;
      if (b === "General" && a !== "General") return -1;
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    return keys.map((k) => ({ name: k, items: map.get(k) }));
  }, [items, categories]);

  return (
    <PublicShell contentClassName="flex flex-col">
      {loading && (
        <motion.div variants={fadeIn(0)} className="p-4">
          Loading…
        </motion.div>
      )}
      {error && (
        <motion.div variants={fadeIn(0)} className="p-4 text-red-600">
          {error}
        </motion.div>
      )}
      {!loading && !error && (
        <motion.div
          variants={staggerContainer(0.12, 0.15)}
          initial="hidden"
          animate="visible"
          className="grow"
        >
          <motion.h1
            variants={slideUp(0)}
            className="text-2xl font-semibold mb-2"
          >
            Our Menu
          </motion.h1>
          <motion.p variants={slideUp(0.05)} className="text-amber-800/80 mb-4">
            Freshly brewed delights and bites.
          </motion.p>

          {grouped.map((group, gIdx) => (
            <section key={group.name} className="mb-6">
              <motion.h2 variants={slideUp(0.06 + gIdx * 0.02)} className="mb-2 text-lg font-semibold text-amber-900">
                {group.name}
              </motion.h2>
              <div className="grid grid-cols-2 gap-4">
                {group.items.map((it, idx) => (
                  <motion.div
                    key={it.id}
                    variants={slideUp(0.08 + (gIdx * 0.02) + idx * 0.02)}
                    whileHover={{ y: -2 }}
                    className="overflow-hidden rounded-xl border border-amber-200/60 bg-amber-50/50 shadow-sm"
                  >
                    <Link
                      to={`/menu/${it.id}`}
                      className="group relative block aspect-square overflow-hidden"
                    >
                      {it.imageUrl ? (
                        <img
                          src={it.imageUrl}
                          alt={it.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-100 to-stone-100 text-amber-800">
                          <span className="px-2 text-center text-sm">
                            {it.name}
                          </span>
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-2">
                        <div className="flex items-end justify-between text-amber-50">
                          <div>
                            <div className="text-[13px] font-semibold leading-tight">
                              {it.name}
                            </div>
                            <div className="text-[11px] opacity-90">
                              {it.category || "General"} • {it.quantity} left
                            </div>
                          </div>
                          <div className="rounded bg-amber-700/95 px-2 py-1 text-[11px] font-semibold">
                            {formatINR(it.price || 0)}
                          </div>
                        </div>
                      </div>
                    </Link>
                    <div className="p-2">
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        className="mt-1 w-full rounded-lg bg-amber-700 px-3 py-2 text-white"
                        onClick={() => add({ id: it.id, name: it.name, price: it.price })}
                        aria-label={`Add ${it.name} to cart`}
                      >
                        Add
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}
        </motion.div>
      )}
    </PublicShell>
  );
}
