(() => {
  const C = window.RN_CONFIG, USOS = window.RN_USOS;
  const V = window.RN_VEICULOS.filter(v => v.unidades > 0);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ico = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  const milKm = n => Array.isArray(n) ? `${Math.round(n[0] / 1000)} a ${Math.round(n[1] / 1000)} mil km` : `${Math.round(n / 1000)} mil km`;
  const nomeUso = id => USOS.find(u => u.id === id).nome;
  const TIPOS = { micro: "Micro-ônibus", onibus: "Ônibus", urbano: "Ônibus urbano" };
  const arTxt = v => v.ar === true ? "Com ar" : v.ar === false ? "Sem ar" : null;
  // Os três Senior têm o mesmo nome: o chassi e o ar diferenciam nas mensagens e no formulário
  const titulo = v => `${v.nome} ${v.ano}${v.id.startsWith("senior") ? ` (${v.chassi}, ${v.ar ? "com ar" : "sem ar"})` : ""}`;

  /* ---------- origem e medição ---------- */
  const dl = window.dataLayer = window.dataLayer || [];
  const evento = (event, dados = {}) => dl.push({ event, ...dados });
  const q = new URLSearchParams(location.search), CH = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  let origem = {};
  try { origem = JSON.parse(sessionStorage.getItem("rn_origem")) || {}; } catch {}
  if (CH.some(k => q.get(k))) { origem = {}; CH.forEach(k => { const v = q.get(k); if (v) origem[k] = v.slice(0, 80); }); }
  try { sessionStorage.setItem("rn_origem", JSON.stringify(origem)); } catch {}
  const codigo = () => [origem.utm_source, origem.utm_campaign].filter(Boolean).join("/") || "pagina";

  const zap = txt => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}`;
  const MSG = {
    lote: "Olá! Quero comprar mais de um ônibus e gostaria de uma proposta.",
    "sem-resultado": "Olá! Não achei na página o ônibus que preciso. Podem me ajudar?",
    padrao: "Olá! Vi a página de ônibus seminovos da Rio Negro e quero mais informações."
  };
  const msgBus = v => `Olá! Tenho interesse no ${titulo(v)} que vi na página de seminovos.`;
  const ref = id => `\n\nRef.: ${codigo()}${id ? "/" + id : ""}`;
  $$("[data-zap]").forEach(a => { a.href = zap((MSG[a.dataset.zap] || MSG.padrao) + ref()); a.target = "_blank"; a.rel = "noopener"; });
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-zap]");
    if (a) evento("clique_whatsapp", { local: a.dataset.zap, veiculo: a.dataset.bus || "", origem: codigo() });
  });

  /* ---------- filtros ---------- */
  const PMIN = Math.min(...V.map(v => v.preco)), PMAX = Math.max(...V.map(v => v.preco));
  const GRUPOS = [
    { id: "tipo", nome: "Tipo", ico: "bus", aberto: true, op: Object.entries(TIPOS).map(([k, n]) => [k, n, v => v.tipo === k]) },
    { id: "preco", nome: "Preço", ico: "preco" },
    { id: "lugares", nome: "Lugares", ico: "banco", op: [["p", "Até 28 lugares", v => v.lugares && v.lugares <= 28], ["m", "De 29 a 46 lugares", v => v.lugares > 28 && v.lugares <= 46], ["g", "Mais de 46 lugares", v => v.lugares > 46], ["x", "A confirmar", v => v.lugares === null]] },
    { id: "ar", nome: "Ar-condicionado", ico: "ar", op: [["s", "Com ar", v => v.ar === true], ["n", "Sem ar", v => v.ar === false], ["x", "A confirmar", v => v.ar === null]] },
    { id: "ano", nome: "Ano", ico: "ano", op: [["a", "2018 ou mais novo", v => v.anoNum >= 2018], ["b", "De 2013 a 2017", v => v.anoNum >= 2013 && v.anoNum <= 2017], ["c", "Até 2012", v => v.anoNum <= 2012]] },
    { id: "marca", nome: "Carroceria", ico: "carroceria", op: [...new Set(V.map(v => v.carroceria))].sort().map(m => [m, m, v => v.carroceria === m]) }
  ];
  const est = { uso: null, preco: PMAX, sel: {} };
  GRUPOS.forEach(g => est.sel[g.id] = new Set());
  if (USOS.some(u => u.id === q.get("uso"))) est.uso = q.get("uso");

  $("#usos").innerHTML = USOS.map(u => `<button class="uso" type="button" data-uso="${u.id}" aria-pressed="false"><strong>${u.nome}</strong><span>${u.frase}</span><img src="assets/img/recorte/${u.img}.webp" alt="" loading="lazy"></button>`).join("");
  $("#grupos").innerHTML = GRUPOS.map(g => `<details class="grupo" ${g.aberto ? "open" : ""}><summary>${ico(g.ico)}${g.nome}<b data-n="${g.id}" hidden></b><svg class="i seta" aria-hidden="true"><use href="#i-baixo"/></svg></summary><div class="grupo__op">${
    g.op ? g.op.map(o => `<label><input type="checkbox" data-g="${g.id}" value="${o[0]}">${o[1]}<span data-c="${g.id}:${o[0]}"></span></label>`).join("")
      : `<div class="faixa"><output id="precoOut"></output><input type="range" id="preco" aria-label="Preço máximo" min="${PMIN}" max="${PMAX}" step="5000" value="${PMAX}"><div><span>${brl(PMIN)}</span><span>${brl(PMAX)}</span></div></div>`}</div></details>`).join("");

  const passa = (v, menos) => (!est.uso || v.usos.includes(est.uso)) && v.preco <= est.preco &&
    GRUPOS.every(g => !g.op || g.id === menos || !est.sel[g.id].size || g.op.some(o => est.sel[g.id].has(o[0]) && o[2](v)));
  const ORDEM = { novo: (a, b) => b.anoNum - a.anoNum || b.preco - a.preco, barato: (a, b) => a.preco - b.preco, caro: (a, b) => b.preco - a.preco, lugares: (a, b) => (b.lugares || 0) - (a.lugares || 0) };

  const precoHTML = v => `<div class="preco"><small>A partir de</small><strong>${brl(v.preco)}</strong><small>Aberto a negociação</small></div>`;
  const semFoto = `<img src="assets/img/estrada.svg" alt=""><p>Fotos em breve</p><p>Peça pelo WhatsApp</p>`;
  const card = v => `<li class="card">
    ${v.fotos ? `<div class="card__img"><img src="assets/img/recorte/${v.id}.webp" width="${v.recorte[0]}" height="${v.recorte[1]}" loading="lazy" alt="${titulo(v)}">` : `<div class="card__img semfoto">${semFoto}`}
      <span class="tag ${v.unidades === 1 ? "tag--unica" : ""}">${v.unidades === 1 ? "Unidade única" : v.unidades + " unidades"}</span></div>
    <div class="card__txt"><h3><button type="button" data-abrir="${v.id}">${v.nome}</button></h3>
      <p class="card__chassi">${v.ano}${v.chassi === v.carroceria ? "" : `, chassi ${v.chassi}`}</p>
      <p class="card__spec">${[v.lugares && v.lugares + " lugares", arTxt(v), v.km && milKm(v.km)].filter(Boolean).join(" · ") || TIPOS[v.tipo]}</p>
      ${precoHTML(v)}<span class="btn btn--linha card__cta" aria-hidden="true">Ver fotos e detalhes</span></div></li>`;

  function pintar() {
    const l = V.filter(v => passa(v)).sort(ORDEM[$("#ordem").value]);
    $("#total").textContent = `${l.length} ${l.length === 1 ? "modelo disponível" : "modelos disponíveis"}`;
    $("#verN").textContent = l.length ? `Ver ${l.length} ${l.length === 1 ? "modelo" : "modelos"}` : "Nenhum modelo";
    $("#grade").innerHTML = l.map(card).join("");
    $("#vazio").hidden = l.length > 0;
    $("#precoOut").textContent = est.preco >= PMAX ? "Qualquer preço" : "Até " + brl(est.preco);
    $("#preco").value = est.preco;
    $$("[data-uso]").forEach(b => b.setAttribute("aria-pressed", b.dataset.uso === est.uso));
    GRUPOS.forEach(g => {
      const k = g.op ? est.sel[g.id].size : +(est.preco < PMAX), b = $(`[data-n="${g.id}"]`);
      b.hidden = !k; b.textContent = k;
      (g.op || []).forEach(o => {
        $(`[data-c="${g.id}:${o[0]}"]`).textContent = V.filter(v => passa(v, g.id) && o[2](v)).length;
        $(`input[data-g="${g.id}"][value="${o[0]}"]`).checked = est.sel[g.id].has(o[0]);
      });
    });
    const f = [];
    if (est.uso) f.push(["uso", "", nomeUso(est.uso)]);
    if (est.preco < PMAX) f.push(["preco", "", "Até " + brl(est.preco)]);
    GRUPOS.forEach(g => (g.op || []).forEach(o => est.sel[g.id].has(o[0]) && f.push([g.id, o[0], o[0] === "x" ? `${g.nome} a confirmar` : o[1]])));
    $("#fichas").innerHTML = f.map(([g, o, t]) => `<li><button type="button" data-tira="${g}" data-o="${o}" aria-label="Remover filtro ${t}">${t}${ico("x")}</button></li>`).join("") + (f.length ? `<li><button type="button" class="limpa" data-limpar>Limpar todos (${f.length})</button></li>` : "");
  }
  const limpar = () => { est.uso = null; est.preco = PMAX; GRUPOS.forEach(g => est.sel[g.id].clear()); pintar(); };

  const filtros = $("#filtros");
  const abrirF = a => { filtros.classList.toggle("aberto", a); document.documentElement.style.overflow = a ? "hidden" : ""; (a ? $(".filtros__cab button") : $("#abrirFiltros")).focus({ preventScroll: true }); };
  filtros.addEventListener("submit", e => e.preventDefault());
  filtros.addEventListener("change", e => {
    const i = e.target; if (!i.dataset.g) return;
    est.sel[i.dataset.g][i.checked ? "add" : "delete"](i.value); pintar(); evento("filtro", { grupo: i.dataset.g, valor: i.value });
  });
  $("#preco").addEventListener("input", e => { est.preco = +e.target.value; pintar(); });
  $("#ordem").addEventListener("change", pintar);
  $("#abrirFiltros").addEventListener("click", () => abrirF(true));
  $$("[data-fechar-filtros]").forEach(b => b.addEventListener("click", () => abrirF(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && filtros.classList.contains("aberto")) abrirF(false); });
  $("#alternar").addEventListener("click", e => {
    const some = $("#onibus").classList.toggle("sem-filtros"), b = e.currentTarget;
    b.setAttribute("aria-expanded", !some); $("span", b).textContent = some ? "Mostrar filtros" : "Ocultar filtros"; $("use", b).setAttribute("href", some ? "#i-dir" : "#i-esq");
  });

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-uso],[data-tira],[data-limpar],[data-abrir]"); if (!t) return;
    const d = t.dataset;
    if (d.uso) {
      est.uso = est.uso === d.uso ? null : d.uso; pintar(); evento("escolha_uso", { uso: est.uso || "todos" });
      if (est.uso) { $("#f-uso").value = nomeUso(est.uso); $("#onibus").scrollIntoView(); }
    } else if (d.tira) {
      if (d.tira === "uso") est.uso = null; else if (d.tira === "preco") est.preco = PMAX; else est.sel[d.tira].delete(d.o);
      pintar();
    } else if ("limpar" in d) limpar();
    else abrir(d.abrir);
  });

  /* ---------- detalhe ---------- */
  const det = $("#det"); let atual, pos = 0, gatilho;
  const midias = v => [...Array.from({ length: v.fotos }, (_, i) => ({ f: `assets/img/fotos/${v.id}-${i + 1}` })), ...(v.video ? [{ v: v.video }] : [])];
  function mostrar(i) {
    const m = midias(atual); pos = (i + m.length) % m.length; const x = m[pos], p = $(".det__palco", det);
    $$(":scope > img, :scope > video", p).forEach(n => n.remove());
    p.insertAdjacentHTML("afterbegin", x.v ? `<video src="${x.v}" controls playsinline preload="metadata"></video>` : `<img src="${x.f}.webp" alt="${titulo(atual)}, foto ${pos + 1} de ${m.length}">`);
    $(".det__cont", det).textContent = `${pos + 1} de ${m.length}`;
    $$(".det__minis button", det).forEach((b, k) => { b.setAttribute("aria-current", k === pos); if (k === pos) b.parentNode.scrollTo({ left: b.offsetLeft - 120 }); });
  }
  function abrir(id, deLink) {
    const v = V.find(x => x.id === id); if (!v) return;
    atual = v; gatilho = deLink ? null : (document.activeElement && document.activeElement.closest("[data-abrir]")) || $(`.card [data-abrir="${id}"]`); const m = midias(v), conf = "A confirmar com a equipe";
    const specs = [["Unidades", v.unidades], ["Ano", v.ano], ["Lugares", v.lugares || conf], ["Ar-condicionado", v.ar === null ? conf : v.ar ? "Sim" : "Não"], [Array.isArray(v.km) ? "Quilometragem" : "Quilometragem média", Array.isArray(v.km) ? v.km.map(n => n.toLocaleString("pt-BR")).join(" a ") + " km" : v.km ? v.km.toLocaleString("pt-BR") + " km" : conf], ["Chassi", v.chassi], ["Carroceria", v.carroceria], ["Uso na frota", v.operacao], ["Frota", v.frota], ["Indicado para", v.usos.map(nomeUso).join(", ")]];
    const galeria = m.length
      ? `<div class="det__palco"><button type="button" class="redondo det__ant" aria-label="Foto anterior">${ico("esq")}</button><button type="button" class="redondo det__prox" aria-label="Próxima foto">${ico("dir")}</button><span class="det__cont"></span></div>
         <div class="det__minis">${m.map((x, i) => `<button type="button" data-i="${i}" aria-label="${x.v ? "Ver vídeo" : "Ver foto " + (i + 1)}">${x.v ? ico("play") : `<img src="${x.f}-mini.webp" alt="" loading="lazy">`}</button>`).join("")}</div>`
      : `<div class="det__semfoto">${semFoto}</div>`;
    det.innerHTML = `<div class="det__in"><div class="det__gal">${galeria}</div>
      <div class="det__info"><button type="button" class="redondo det__x" aria-label="Fechar">${ico("x")}</button>
        <h2 id="detNome">${v.nome}</h2><p class="det__sub">${v.ano}, ${TIPOS[v.tipo].toLowerCase()}</p><p class="det__res">${v.resumo}</p>${precoHTML(v)}
        <dl class="specs">${specs.map(s => `<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join("")}</dl>
        <div class="det__cta"><button type="button" class="btn btn--amarelo" id="detAg">Agendar visita</button><a class="btn btn--linha" target="_blank" rel="noopener" data-zap="detalhe" data-bus="${v.id}" href="${zap(msgBus(v) + ref(v.id))}">${ico("zap")}WhatsApp</a></div></div></div>`;
    if (m.length) mostrar(0);
    if (!det.open) det.showModal();
    document.documentElement.style.overflow = "hidden";
    if (!deLink) history.replaceState(null, "", "#" + id);
    evento("ver_veiculo", { veiculo: id, preco: v.preco, origem: codigo() });
  }
  det.addEventListener("click", e => {
    if (e.target === det || e.target.closest(".det__x")) return det.close();
    if (e.target.closest(".det__ant")) return mostrar(pos - 1);
    if (e.target.closest(".det__prox")) return mostrar(pos + 1);
    const b = e.target.closest("[data-i]"); if (b) return mostrar(+b.dataset.i);
    if (e.target.closest("#detAg")) {
      const v = atual; gatilho = null; det.close(); escolher(v);
      // espera o evento close devolver a rolagem à página
      setTimeout(() => { $("#agendar").scrollIntoView(); $("#f-uso").focus({ preventScroll: true }); }, 30);
    }
  });
  det.addEventListener("keydown", e => {
    if (!midias(atual).length || e.target.tagName === "VIDEO") return;
    if (e.key === "ArrowLeft") mostrar(pos - 1);
    if (e.key === "ArrowRight") mostrar(pos + 1);
  });
  let tx = null;
  det.addEventListener("touchstart", e => { tx = e.target.matches(".det__palco > img") ? e.touches[0].clientX : null; }, { passive: true });
  det.addEventListener("touchend", e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 45) mostrar(pos + (d < 0 ? 1 : -1)); });
  det.addEventListener("close", () => {
    $$("video", det).forEach(v => v.pause()); document.documentElement.style.overflow = "";
    history.replaceState(null, "", location.pathname + location.search);
    if (gatilho && gatilho.isConnected) gatilho.focus({ preventScroll: true });
  });
  const doLink = () => { const h = location.hash.slice(1); if (V.some(v => v.id === h)) abrir(h, true); };
  addEventListener("hashchange", doLink);

  /* ---------- agendamento ---------- */
  const form = $("#form"), iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const br = s => s.split("-").reverse().slice(0, 2).join("/");
  const noRecesso = s => s >= C.recesso.inicio && s <= C.recesso.fim;
  const util = d => { const s = iso(d); return d.getDay() % 6 !== 0 && !noRecesso(s) && !C.feriados.includes(s); };
  const min = new Date(); for (let n = 0; n < C.antecedenciaDiasUteis;) { min.setDate(min.getDate() + 1); if (util(min)) n++; }
  // Só terças e quartas (C.diasDeVisita) que não caem em feriado ou recesso, depois da antecedência
  const semana = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"], datas = [];
  for (const d = new Date(min); datas.length < 8; d.setDate(d.getDate() + 1)) if (util(d) && C.diasDeVisita.includes(d.getDay())) datas.push(new Date(d));
  $("#f-data").insertAdjacentHTML("beforeend", datas.map(d => `<option value="${iso(d)}">${semana[d.getDay()][0].toUpperCase() + semana[d.getDay()].slice(1)}, ${br(iso(d))}</option>`).join(""));
  $("#d-data").textContent = `Terças e quartas, ${C.horarioDeVisita}.`;
  if (noRecesso(iso(new Date()))) {
    const a = $("#avisoRecesso"), volta = new Date(C.recesso.fim + "T12:00");
    do volta.setDate(volta.getDate() + 1); while (!util(volta));
    a.textContent = `Estamos em recesso até ${br(C.recesso.fim)}. Envie seu pedido e a gente chama você a partir de ${br(iso(volta))}.`; a.hidden = false;
  }

  $("#f-uso").insertAdjacentHTML("beforeend", USOS.map(u => `<option>${u.nome}</option>`).join("") + "<option>Outro uso</option>");
  $("#f-modelo").insertAdjacentHTML("beforeend", V.map(v => `<option value="${titulo(v)}" data-id="${v.id}">${titulo(v)}</option>`).join(""));
  if (est.uso) $("#f-uso").value = nomeUso(est.uso);
  function resumo() {
    const v = V.find(x => x.id === $("#f-modelo").selectedOptions[0].dataset.id), b = $("#busForm"); b.hidden = !v;
    if (v) b.innerHTML = `${v.fotos ? `<img src="assets/img/recorte/${v.id}.webp" alt="">` : ""}<p>${titulo(v)}<span>A partir de ${brl(v.preco)}</span></p>`;
  }
  const escolher = v => { $("#f-modelo").value = titulo(v); if (v.usos.length === 1 && !$("#f-uso").value) $("#f-uso").value = nomeUso(v.usos[0]); resumo(); };
  $("#f-modelo").addEventListener("change", resumo);
  const mascara = (el, fn) => el.addEventListener("input", () => { el.value = fn(el.value.replace(/\D/g, "")); });
  mascara($("#f-fone"), n => {
    if (n.length > 11 && n.startsWith("55")) n = n.slice(2);
    n = n.slice(0, 11);
    if (n.length < 3) return n;
    const corte = n.length < 11 ? 6 : 7;
    return `(${n.slice(0, 2)}) ${n.slice(2, corte)}${n.length > corte ? "-" + n.slice(corte) : ""}`;
  });
  // até 11 números, CPF (000.000.000-00); acima disso, CNPJ (00.000.000/0000-00)
  mascara($("#f-doc"), n => (n = n.slice(0, 14)).length <= 11
    ? n.replace(/^(\d{3})(\d)/, "$1.$2").replace(/^(\d{3}\.\d{3})(\d)/, "$1.$2").replace(/^(\d{3}\.\d{3}\.\d{3})(\d)/, "$1-$2")
    : n.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{0,2})/, (_, a, b, c, d, e) => `${a}.${b}.${c}/${d}${e ? "-" + e : ""}`));

  const problema = el => {
    const v = el.value.trim();
    if (el.required && !v) return "Preencha os campos destacados para enviar.";
    if (el.id === "f-fone" && v.replace(/\D/g, "").length < 10) return "Confira o WhatsApp: informe DDD e número.";
    if (el.id === "f-doc" && v && ![11, 14].includes(v.replace(/\D/g, "").length)) return "Confira o documento: o CPF tem 11 números e o CNPJ, 14. Ou deixe em branco.";
    return "";
  };
  const campos = $$("input:not([type=checkbox]),select", form);
  const erro = t => { $("#erro").textContent = t; $("#erro").hidden = !t; };
  campos.forEach(c => c.addEventListener("change", () => { if (c.getAttribute("aria-invalid") === "true" && !problema(c)) c.removeAttribute("aria-invalid"); }));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const ruins = campos.filter(c => { const p = problema(c); if (p) c.setAttribute("aria-invalid", "true"); else c.removeAttribute("aria-invalid"); return p; });
    if (ruins.length) { erro(problema(ruins[0])); ruins[0].focus(); return; }
    erro("");
    const d = Object.fromEntries(new FormData(form)); d.novidades = d.novidades || "Não";
    const vid = $("#f-modelo").selectedOptions[0].dataset.id || "";
    // Formato que o script da planilha espera (doPost em "Acompanhamento de leads")
    const P = C.planilha || {}, lista = (campo, v) => (P[campo] && P[campo][v]) || v, veic = V.find(x => x.id === vid);
    const lead = {
      chave: C.leadChave, site_empresa: d.site_empresa || "",
      nome: d.nome, whatsapp: d.whatsapp, cidade: d.cidade, empresa: d.empresa, documento: d.cnpj_cpf,
      publico: lista("publico", d.uso), veiculo: veic ? veic.planilha || titulo(veic) : "",
      quantidade: { "1": 1, "2 a 5": 2, "Mais de 5": 6 }[d.quantidade] || 1,
      pagamento: lista("pagamento", d.pagamento), prazo: lista("prazo", d.prazo), decisor: lista("decisor", d.decisor), visita: "Sim",
      tempo_mercado: lista("tempo_mercado", d.tempo_transporte), ja_comprou: lista("ja_comprou", d.experiencia),
      data_visita: `${$("#f-data").selectedOptions[0].text}, ${C.horarioDeVisita}`, utm_source: origem.utm_source || "", utm_campaign: origem.utm_campaign || "",
      mensagem: [!veic && "Modelo: " + d.modelo, d.quantidade !== "1" && "Quantidade: " + d.quantidade, "Quem decide: " + d.decisor, "Receber novidades: " + d.novidades, "Ref.: " + codigo() + (vid ? "/" + vid : "")].filter(Boolean).join(" | ")
    };
    const txt = `Olá! Quero agendar uma visita à garagem.\n\nModelo: ${d.modelo}\nQuantidade: ${d.quantidade}\nUso: ${d.uso}\nPagamento: ${d.pagamento}\nData: ${$("#f-data").selectedOptions[0].text.toLowerCase()}, ${C.horarioDeVisita}\nPrazo de compra: ${d.prazo}\n\nNome: ${d.nome}\nWhatsApp: ${d.whatsapp}\nCidade: ${d.cidade}${d.empresa ? `\nEmpresa: ${d.empresa}` : ""}${d.cnpj_cpf ? `\nCNPJ/CPF: ${d.cnpj_cpf}` : ""}\nDecisão: ${d.decisor}\nTempo no transporte: ${d.tempo_transporte}\nJá comprou ônibus usado: ${d.experiencia}\nReceber novidades: ${d.novidades}` + ref(vid);
    // A planilha recebe em segundo plano (no-cors: o Apps Script não responde CORS) e o WhatsApp
    // abre no mesmo clique, para o navegador não bloquear a janela.
    if (C.leadEndpoint) try { fetch(C.leadEndpoint, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(lead) }).catch(() => {}); } catch {}
    window.open(zap(txt), "_blank", "noopener");
    const t = "Falta só enviar a mensagem", p = C.leadEndpoint
      ? "Registramos seu pedido e abrimos o WhatsApp com as respostas já escritas. Toque em enviar para falar direto com a equipe. Se a conversa não abriu, use o botão abaixo."
      : "Abrimos o WhatsApp com suas respostas já escritas. Toque em enviar para a equipe receber o pedido. Se a conversa não abriu, use o botão abaixo.";
    evento("pedido_visita", { veiculo: vid, uso: d.uso, quantidade: d.quantidade, pagamento: d.pagamento, origem: codigo() });
    form.hidden = true; $("#okT").textContent = t; $("#okP").textContent = p; $("#okZap").href = zap(txt); $("#ok").hidden = false; $("#ok").focus();
  });

  /* ---------- navegação ---------- */
  const menu = $("#menu"), bm = $(".topo__menu"), tmenu = a => { menu.classList.toggle("aberto", a); bm.setAttribute("aria-expanded", a); };
  bm.addEventListener("click", () => tmenu(!menu.classList.contains("aberto")));
  menu.addEventListener("click", () => tmenu(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") tmenu(false); });
  let agVis = false;
  const rola = () => { $(".barra").classList.toggle("visivel", scrollY > 500 && !agVis); const hero = $(".hero").offsetHeight; $(".ajuda").classList.toggle("curto", scrollY < hero - 200 || scrollY > hero + 900); };
  new IntersectionObserver(([x]) => { agVis = x.isIntersecting; rola(); }).observe($("#agendar"));
  addEventListener("scroll", rola, { passive: true });
  $$(".faq summary").forEach(s => {
    const pergunta = s.textContent.trim();
    s.insertAdjacentHTML("beforeend", `<svg class="i seta" aria-hidden="true"><use href="#i-baixo"/></svg>`);
    s.parentNode.addEventListener("toggle", () => s.parentNode.open && evento("duvida_aberta", { pergunta }));
  });

  /* ---------- GTM só depois do aceite ---------- */
  if (C.gtmId) {
    const liga = () => { dl.push({ "gtm.start": Date.now(), event: "gtm.js" }); const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtm.js?id=" + C.gtmId; document.head.append(s); };
    let ok; try { ok = localStorage.getItem("rn_cookies"); } catch {}
    if (ok === "sim") liga();
    else if (!ok) {
      const d = document.createElement("div"); d.className = "cookies"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "Cookies");
      d.innerHTML = `<p>Usamos cookies para medir as visitas e melhorar nossos anúncios.</p><div><button class="btn btn--amarelo btn--p" data-r="sim">Aceitar</button><button class="btn btn--linha btn--p" data-r="nao">Recusar</button></div>`;
      d.addEventListener("click", e => { const r = e.target.dataset.r; if (!r) return; try { localStorage.setItem("rn_cookies", r); } catch {} if (r === "sim") liga(); d.remove(); });
      document.body.append(d);
    }
  }

  /* ---------- dados estruturados ---------- */
  const ld = document.createElement("script"); ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: V.map((v, i) => ({ "@type": "ListItem", position: i + 1, item: {
    "@type": "Vehicle", name: titulo(v), vehicleModelDate: String(v.anoNum), itemCondition: "https://schema.org/UsedCondition", brand: v.carroceria,
    ...(v.lugares ? { vehicleSeatingCapacity: v.lugares } : {}), ...(v.fotos ? { image: new URL(`assets/img/fotos/${v.id}-1.webp`, document.baseURI).href } : {}),
    offers: { "@type": "Offer", priceCurrency: "BRL", price: v.preco, availability: "https://schema.org/InStock", seller: { "@type": "Organization", name: "Rio Negro Transportes" } } } })) });
  document.head.append(ld);

  pintar(); rola(); doLink();
})();
