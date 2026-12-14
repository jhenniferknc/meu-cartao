const CONFIG = {
  nome: "Jhennifer Kelly",
  cargo: "Desenvolvedora full stack",
  empresa: "Synchro",
  site: "https://jhenniferknc.github.io/MeuCartao/",
  github: "https://github.com/jhenniferknc",
  githubUser: "jhenniferknc",
  linkedin: "https://www.linkedin.com/in/jhennifer-kelly-870269258/",
  instagram: "https://instagram.com/jhenniferknc",
  email: "",
  frases: [
    "Desenvolvedora full stack",
    "Frontend com olhar de analista",
    "Explorando IA com SDD",
    "Código, design e um pouco de música",
  ],
};

const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

$(".theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  const novo = root.dataset.theme === "escuro" ? "claro" : "escuro";
  root.dataset.theme = novo;
  try { localStorage.setItem("tema", novo); } catch (e) {}
});

const card = $("#cartao");
if (!reduzMovimento) {
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.classList.add("is-tilting");
    card.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);
    card.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    card.style.setProperty("--gx", `${x * 100}%`);
    card.style.setProperty("--gy", `${y * 100}%`);
  });
  card.addEventListener("pointerleave", () => {
    card.classList.remove("is-tilting");
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  });
}

(function digitar() {
  const alvo = $(".typed");
  if (reduzMovimento || !alvo) return;
  let frase = 0, letra = CONFIG.frases[0].length, apagando = true;

  function passo() {
    const texto = CONFIG.frases[frase];
    letra += apagando ? -1 : 1;
    alvo.textContent = texto.slice(0, letra);

    let espera = apagando ? 35 : 70;
    if (!apagando && letra === texto.length) { apagando = true; espera = 2200; }
    else if (apagando && letra === 0) {
      apagando = false;
      frase = (frase + 1) % CONFIG.frases.length;
      espera = 400;
    }
    setTimeout(passo, espera);
  }
  setTimeout(passo, 2600);
})();
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
