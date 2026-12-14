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

$$(".grid, .facts, .skills").forEach((grupo) => {
  [...grupo.children].forEach((el, i) => el.style.setProperty("--d", `${i * 0.08}s`));
});

if ("IntersectionObserver" in window) {
  const revelar = new IntersectionObserver((entradas) => {
    entradas.forEach((ent) => {
      if (ent.isIntersecting) {
        ent.target.classList.add("is-visible");
        revelar.unobserve(ent.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => revelar.observe(el));

  const links = $$(".nav__links a");
  const ativo = new IntersectionObserver((entradas) => {
    entradas.forEach((ent) => {
      if (!ent.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${ent.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => ativo.observe(s));
} else {
  $$(".reveal").forEach((el) => el.classList.add("is-visible"));
}

$$(".filters .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const filtro = chip.dataset.filter;
    $$(".filters .chip").forEach((c) => {
      const on = c === chip;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    $$(".tile").forEach((tile) => {
      const mostra = filtro === "todos" || tile.dataset.cat === filtro;
      tile.classList.toggle("is-hidden", !mostra);
      if (mostra) {
        tile.classList.add("is-visible");
        tile.classList.remove("is-entering");
        void tile.offsetWidth;
        tile.classList.add("is-entering");
      }
    });
  });
});

$$(".tile").forEach((tile) => {
  tile.addEventListener("pointermove", (e) => {
    const r = tile.getBoundingClientRect();
    tile.style.setProperty("--mx", `${e.clientX - r.left}px`);
    tile.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

const CORES_LINGUAGEM = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Java: "#b07219",
  HTML: "#e34c26", CSS: "#563d7c", Kotlin: "#A97BFF", Dart: "#00B4AB", Vue: "#41b883", C: "#555555",
};

async function carregarRepos() {
  const box = $(".repos");
  try {
    const resp = await fetch(`https://api.github.com/users/${CONFIG.githubUser}/repos?sort=updated&per_page=30`);
    if (!resp.ok) throw new Error(resp.status);
    const repos = (await resp.json()).filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== CONFIG.githubUser.toLowerCase()).slice(0, 4);
    if (!repos.length) throw new Error("vazio");

    box.replaceChildren(...repos.map((r) => {
      const a = document.createElement("a");
      a.className = "repo reveal is-visible";
      a.href = r.html_url;
      a.target = "_blank";
      a.rel = "noopener";

      const nome = document.createElement("span");
      nome.className = "repo__name";
      nome.textContent = r.name;

      const desc = document.createElement("span");
      desc.className = "repo__desc";
      desc.textContent = r.description || "Sem descrição.";

      const meta = document.createElement("span");
      meta.className = "repo__meta";
      if (r.language) {
        const lang = document.createElement("span");
        lang.className = "repo__lang";
        const bolinha = document.createElement("i");
        bolinha.style.setProperty("--c", CORES_LINGUAGEM[r.language] || "");
        lang.append(bolinha, r.language);
        meta.append(lang);
      }
      const data = document.createElement("span");
      data.textContent = `Atualizado em ${new Date(r.pushed_at || r.updated_at).toLocaleDateString("pt-BR", { month: "short", year: "numeric" })}`;
      meta.append(data);
      if (r.stargazers_count) {
        const estrelas = document.createElement("span");
        estrelas.textContent = `★ ${r.stargazers_count}`;
        meta.append(estrelas);
      }

      a.append(nome, desc, meta);
      return a;
    }));
  } catch (err) {
    const p = document.createElement("p");
    p.className = "repos__error";
    p.textContent = "Não consegui carregar os repositórios agora. Veja direto no GitHub pelo botão abaixo.";
    box.replaceChildren(p);
  }
}

if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver((ents) => {
    if (ents.some((e) => e.isIntersecting)) { carregarRepos(); obs.disconnect(); }
  }, { rootMargin: "400px" });
  obs.observe($("#github"));
} else {
  carregarRepos();
}
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
