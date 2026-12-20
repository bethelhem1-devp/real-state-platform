import { Link } from "react-router-dom";
import { properties } from "../../data/properties";

const areas = [
  { name: "Bole", img: "/images/properties/rls_gpuls2.jpg" },
  { name: "CMC", img: "/images/properties/rls_buld.webp" },
  { name: "Summit", img: "/images/properties/rls_gpuls2_2.jpg" },
  { name: "Kazanchis", img: "/images/properties/rls_home_2.jpg" },
  { name: "Sarbet", img: "/images/properties/moti-abebe-w2T86OhdFD8-unsplash.jpg" },
  { name: "Old Airport", img: "/images/properties/rls_home.jpg" },
];

export default function BrowseByArea() {
  const countFor = (name) =>
    properties.filter((p) => p.location === name).length;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-gold">
            Explore the city
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Browse by Area
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {areas.map((a) => (
            <Link
              key={a.name}
              to={`/listings?location=${encodeURIComponent(a.name)}`}
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-ink"
            >
              <img
                src={a.img}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-display text-2xl">{a.name}</h3>
                <p className="text-sm text-white/80">
                  {countFor(a.name)} {countFor(a.name) === 1 ? "property" : "properties"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}