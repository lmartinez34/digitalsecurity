import { API_ORIGIN } from "./api.js";
import { h } from "./dom.js";

export function detailUrl(id) {
  return `Detalle.html?id=${encodeURIComponent(id)}`;
}

export function canEditMovie(user, movie) {
  return user?.role === "admin" || (user?.role === "seller" && user.id === movie.sellerId);
}

export function paintPoster(element, movie) {
  const accent = /^#[0-9a-f]{6}$/i.test(movie.color) ? movie.color : "#ff2e88";
  const fallback = `linear-gradient(135deg, ${accent}, #100b17 75%)`;
  element.style.setProperty("--accent", accent);
  element.style.backgroundImage = fallback;
  // Solo imágenes propias: las del catálogo inicial y las subidas a la API.
  if (/^\/(images|uploads)\/[\w-]+\.(jpg|png|webp)$/.test(movie.image)) {
    element.style.backgroundImage = `url("${API_ORIGIN}${movie.image}"), ${fallback}`;
  }
}

export function movieCard(movie, action = "") {
  const art = h("div", { class: "card-art" },
    h("p", { class: "year-stamp" }, movie.year),
    h("div", {}, h("h2", {}, movie.title)));
  paintPoster(art, movie);

  return h("article", { class: "movie-card" },
    h("a", { href: detailUrl(movie.id), "aria-label": `Ver ficha de ${movie.title}` },
      h("div", { class: "vhs-sleeve" },
        h("div", { class: "tape", "aria-hidden": "true" },
          h("span", { class: "reel" }), h("b", {}, "Video Home System"), h("span", { class: "reel" })),
        art),
      h("div", { class: "card-info" },
        h("div", {},
          h("p", { class: "card-tagline" }, movie.tagline),
          h("h3", { class: "card-title" }, movie.title),
          h("p", { class: "movie-meta" }, [movie.genre, movie.runtime, movie.rating].filter(Boolean).join(" · ")),
          h("p", { class: "card-synopsis" }, movie.synopsis || movie.description)))),
    action);
}
