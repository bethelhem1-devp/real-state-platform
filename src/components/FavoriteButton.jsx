import { useFavorites } from "../context/favoritesContext";

export default function FavoriteButton({ id, className = "" }) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(id);

  const handleClick = (e) => {
    e.preventDefault();   // the card is a <Link>: don't navigate
    e.stopPropagation();
    toggle(id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Save to favorites"}
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl shadow transition hover:scale-110 ${
        active ? "text-red-500" : "text-ink/60"
      } ${className}`}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}