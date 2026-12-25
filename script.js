const zoom = document.querySelector(".zoom");
const grandeImage = zoom.querySelector("img");

document.querySelectorAll(".photo a, .galerie a, .resultat a").forEach((lien) => {
  lien.addEventListener("click", (e) => {
    e.preventDefault();
    grandeImage.src = lien.href;
    grandeImage.alt = lien.querySelector("img").alt;
    zoom.showModal();
  });
});

zoom.querySelector("button").addEventListener("click", () => zoom.close());
zoom.addEventListener("click", (e) => {
  if (e.target === zoom) zoom.close();
});

const defile = document.querySelector(".defile");

if (defile) {
  const precedent = document.querySelector(".precedent");
  const suivant = document.querySelector(".suivant");

  const majFleches = () => {
    precedent.disabled = defile.scrollLeft < 5;
    suivant.disabled = defile.scrollLeft + defile.clientWidth > defile.scrollWidth - 5;
  };

  precedent.addEventListener("click", () => defile.scrollBy({ left: -defile.clientWidth * 0.8 }));
  suivant.addEventListener("click", () => defile.scrollBy({ left: defile.clientWidth * 0.8 }));
  defile.addEventListener("scroll", majFleches);
  window.addEventListener("resize", majFleches);
  majFleches();
}
