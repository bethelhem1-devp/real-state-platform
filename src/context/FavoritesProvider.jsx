import { useEffect, useState } from "react";
import { FavoritesContext } from "./favoritesContext";

const KEY = "dream-builder-favorites";

// localStorage can fail (private mode, corrupted data), so always guard it
function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      // storage unavailable: favorites just won't persist
    }
  }, [ids]);

  const toggle = (id) =>
    setIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const value = {
    ids,
    count: ids.length,
    toggle,
    isFavorite: (id) => ids.includes(id),
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}