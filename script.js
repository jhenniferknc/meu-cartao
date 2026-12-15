const CONFIG = {
  nome: "Jhennifer Kelly",
  cargo: "Desenvolvedora full stack",
  empresa: "Synchro",
  site: "https://jhenniferknc.github.io/meu-cartao/",
  github: "https://github.com/jhenniferknc",
  githubUser: "jhenniferknc",
  linkedin: "https://www.linkedin.com/in/jhenniferknc/",
  instagram: "https://instagram.com/jhenniferknc",
  email: "",
  reposDestaque: ["chat-noir", "skills-shedevs", "identificador-de-genero-musical", "agendamento-de-laboratorio"],
  telefone: "+55 83 99929-8063",
  whatsapp: "https://wa.me/5583999298063",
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

let toastTimer;
function showMessage(text) {
  const toast = $(".toast");
  toast.textContent = text;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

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
    const zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    tile.style.setProperty("--mx", `${(e.clientX - r.left) / zoom}px`);
    tile.style.setProperty("--my", `${(e.clientY - r.top) / zoom}px`);
  });
});

const CORES_LINGUAGEM = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Java: "#b07219",
  HTML: "#e34c26", CSS: "#563d7c", Kotlin: "#A97BFF", Dart: "#00B4AB", Vue: "#41b883", C: "#555555",
};

async function carregarRepos() {
  const box = $(".repos");
  try {
    const resp = await fetch(`https://api.github.com/users/${CONFIG.githubUser}/repos?sort=updated&per_page=100`);
    if (!resp.ok) throw new Error(resp.status);
    const todos = await resp.json();
    const porNome = new Map(todos.map((r) => [r.name.toLowerCase(), r]));
    const repos = CONFIG.reposDestaque.map((nome) => porNome.get(nome.toLowerCase())).filter(Boolean);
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

function baixarVCard() {
  const [primeiro, ...resto] = CONFIG.nome.split(" ");
  const linhas = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${resto.join(" ")};${primeiro};;;`,
    `FN:${CONFIG.nome}`,
    `ORG:${CONFIG.empresa}`,
    `TITLE:${CONFIG.cargo}`,
    CONFIG.telefone && `TEL;TYPE=CELL:${CONFIG.telefone}`,
    CONFIG.email && `EMAIL;TYPE=INTERNET:${CONFIG.email}`,
    `URL:${CONFIG.site}`,
    `URL;TYPE=GitHub:${CONFIG.github}`,
    `URL;TYPE=LinkedIn:${CONFIG.linkedin}`,
    `X-SOCIALPROFILE;TYPE=instagram:${CONFIG.instagram}`,
    "END:VCARD",
  ].filter(Boolean);

  const blob = new Blob([linhas.join("\r\n")], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "jhennifer-kelly.vcf";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showMessage("Contato baixado. Abra o arquivo para salvar na agenda.");
}

function carregarScript(src) {
  return new Promise((ok, falha) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = ok;
    s.onerror = falha;
    document.head.append(s);
  });
}

async function abrirQR() {
  const dialog = $("#qr-dialog");
  const alvo = $("#qr-code");
  try {
    if (!window.qrcode) {
      await carregarScript("https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js");
    }
    if (!alvo.firstChild) {
      const qr = window.qrcode(0, "M");
      qr.addData(CONFIG.site);
      qr.make();
      const img = document.createElement("img");
      img.src = qr.createDataURL(8, 0);
      img.alt = `QR code para ${CONFIG.site}`;
      img.style.imageRendering = "pixelated";
      alvo.append(img);
    }
    dialog.showModal();
  } catch (e) {
    showMessage("Não foi possível gerar o QR code agora.");
  }
}

async function compartilhar() {
  const dados = { title: `${CONFIG.nome} · Cartão`, text: "Conheça meu cartão:", url: CONFIG.site };
  if (navigator.share) {
    try { await navigator.share(dados); } catch (e) {}
    return;
  }
  copiar(CONFIG.site, "Link do cartão copiado!");
}

async function copiar(texto, aviso) {
  try {
    await navigator.clipboard.writeText(texto);
    showMessage(aviso);
  } catch (e) {
    showMessage(texto);
  }
}

let audio;
function tocarAcorde() {
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  const freqs = [82.41, 123.47, 164.81, 207.65, 246.94, 329.63];
  const sr = audio.sampleRate;
  const cordas = $$(".strings span").reverse();

  freqs.forEach((f, i) => {
    const n = Math.floor(sr * 2.5);
    const buffer = audio.createBuffer(1, n, sr);
    const d = buffer.getChannelData(0);
    const p = Math.round(sr / f);
    for (let k = 0; k < p; k++) d[k] = Math.random() * 2 - 1;
    for (let k = p; k < n; k++) d[k] = 0.996 * 0.5 * (d[k - p] + d[k - p + 1]);

    const src = audio.createBufferSource();
    const ganho = audio.createGain();
    ganho.gain.value = 0.18;
    src.buffer = buffer;
    src.connect(ganho).connect(audio.destination);
    const atraso = i * 0.035;
    src.start(audio.currentTime + atraso);

    const corda = cordas[i];
    if (corda && !reduzMovimento) {
      setTimeout(() => {
        corda.classList.remove("is-vibrating");
        void corda.offsetWidth;
        corda.classList.add("is-vibrating");
      }, atraso * 1000);
    }
  });
}

const ACOES = {
  vcard: baixarVCard,
  qr: abrirQR,
  "close-qr": () => $("#qr-dialog").close(),
  share: compartilhar,
  email: () => copiar(CONFIG.email, "E-mail copiado!"),
  strum: tocarAcorde,
};

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (btn && ACOES[btn.dataset.action]) ACOES[btn.dataset.action]();
});

$("#qr-dialog").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  const fora = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  if (e.target === e.currentTarget && fora) e.currentTarget.close();
});

if (CONFIG.email) $$('[data-action="email"]').forEach((b) => (b.hidden = false));
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
