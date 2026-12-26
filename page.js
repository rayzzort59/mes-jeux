// Les mondes : une bande ouverte à la fois. Sur ordinateur elles défilent seules tant qu'on n'y touche pas.
const calme = matchMedia("(prefers-reduced-motion:reduce)").matches, large = matchMedia("(min-width:900px)"), frise = document.querySelector(".frise"), bandes = [...frise.children];
let ici = 0, libre = !calme, vue = false;
const ouvre = n => { ici = n; bandes.forEach((b, i) => { b.classList.toggle("la", i === n); b.setAttribute("aria-expanded", i === n); }); };
bandes.forEach((b, i) => { b.addEventListener("click", () => { libre = false; ouvre(i); }); b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && large.matches) { libre = false; ouvre(i); } }); b.addEventListener("focus", () => { if (b.matches(":focus-visible")) { libre = false; ouvre(i); } }); });
frise.addEventListener("pointerleave", () => { libre = !calme; });
new IntersectionObserver(e => { vue = e[0].isIntersecting; }, { threshold: .5 }).observe(frise);
setInterval(() => { if (libre && vue && large.matches && !document.hidden) ouvre((ici + 1) % bandes.length); }, 3200);

// Le film du jeu : joue seulement quand on le voit ; un toucher l'arrête ou le relance.
const film = document.querySelector(".telephone video"); let voulu = !calme;
new IntersectionObserver(e => { if (e[0].isIntersecting && voulu) film.play().catch(() => {}); else film.pause(); }, { threshold: .3 }).observe(film);
film.addEventListener("click", () => { voulu = film.paused; voulu ? film.play().catch(() => {}) : film.pause(); });
