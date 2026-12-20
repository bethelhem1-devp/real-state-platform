import { Link } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";
import { useFavorites } from "../context/favoritesContext";

export default function Favorites() {
  const { ids } = useFavorites();
  const saved = properties.filter((p) => ids.includes(p.id));

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="font-display text-4xl font-semibold">Saved Properties</h1>
      <p className="mt-2 text-sm text-ink/60">
        {saved.length} {saved.length === 1 ? "property" : "properties"} saved on this device
      </p>

      {saved.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-gold/50 bg-white py-16 text-center">
          <p className="font-display text-2xl">No saved properties yet</p>
          <p className="mt-2 text-sm text-ink/60">
            Tap the heart on any property to save it here.
          </p>
          <Link
            to="/listings"
            className="mt-6 inline-block rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink hover:bg-gold-light"
          >
            Browse properties
          </Link>
        </div>
      )}
    </section>
  );
}