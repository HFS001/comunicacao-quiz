(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const toFaDigits = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

  /* ---------- Global Persian toggle ---------- */
  const globalFa = $("#globalFa");
  const setGlobalFa = (on) => {
    document.body.classList.toggle("show-fa", on);
    globalFa.setAttribute("aria-pressed", on);
    globalFa.textContent = on ? "فارسی ✓" : "فارسی";
    localStorage.setItem("showFa", on ? "1" : "0");
  };
  globalFa.addEventListener("click", () => setGlobalFa(!document.body.classList.contains("show-fa")));
  setGlobalFa(localStorage.getItem("showFa") === "1");

  // Per-card Persian toggle (event delegation)
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".btn-fa-sm");
    if (b) { e.stopPropagation(); b.closest(".card").classList.toggle("show-fa"); }
  });

  /* ---------- Tabs ---------- */
  document.querySelectorAll(".tab").forEach((t) =>
    t.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === t));
      $("#study").classList.toggle("hidden", t.dataset.mode !== "study");
      $("#quiz").classList.toggle("hidden", t.dataset.mode !== "quiz");
      window.scrollTo(0, 0);
    })
  );

  /* ---------- Study mode ---------- */
  const optHTML = ([pt, fa], cls = "") =>
    `<li class="opt ${cls}"><span class="dot"></span><div class="body">${esc(pt)}<div class="fa">${esc(fa)}</div></div></li>`;

  const studyList = $("#studyList");
  studyList.innerHTML = QUESTIONS.map((q, i) => `
    <article class="card" data-search="${esc((q.q + " " + q.fa + " " + q.o.flat().join(" ")).toLowerCase())}">
      <div class="q-head">
        <span class="q-num">${i + 1}</span>
        <div class="q-text">${esc(q.q)}<div class="fa">${esc(q.fa)}</div></div>
        <button class="btn-fa-sm" title="Ver tradução em persa">فا</button>
      </div>
      <ul class="opts">${q.o.map((o, j) => optHTML(o, j === q.a ? "correct" : "")).join("")}</ul>
      <button class="btn reveal hidden">Mostrar resposta <span class="fa-inline">نمایش پاسخ</span></button>
    </article>`).join("");

  $("#search").addEventListener("input", (e) => {
    const term = e.target.value.trim().toLowerCase();
    studyList.querySelectorAll(".card").forEach((c) =>
      c.classList.toggle("hidden", term && !c.dataset.search.includes(term)));
  });

  const hideAnswers = $("#hideAnswers");
  hideAnswers.addEventListener("change", () => {
    document.body.classList.toggle("hide-answers", hideAnswers.checked);
    studyList.querySelectorAll(".card").forEach((c) => {
      c.classList.remove("revealed");
      c.querySelector(".reveal").classList.toggle("hidden", !hideAnswers.checked);
    });
  });
  studyList.addEventListener("click", (e) => {
    const r = e.target.closest(".reveal");
    if (!r) return;
    const card = r.closest(".card");
    card.querySelectorAll(".opt.correct").forEach((o) => {
      o.style.background = "var(--green-soft)";
      o.querySelector(".dot").style.cssText = "background:var(--green);border-color:var(--green)";
      o.querySelector(".dot").textContent = "✓";
    });
    r.classList.add("hidden");
  });
  // reset inline reveal styles when toggling hide mode
  hideAnswers.addEventListener("change", () =>
    studyList.querySelectorAll(".opt.correct").forEach((o) => {
      o.style.background = ""; o.querySelector(".dot").style.cssText = ""; o.querySelector(".dot").textContent = "";
    }));

  /* ---------- Quiz mode ---------- */
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  $("#totalQ").textContent = QUESTIONS.length;
  $("#totalQfa").textContent = toFaDigits(QUESTIONS.length);
  const showBest = () => {
    const best = localStorage.getItem("bestScore");
    $("#bestScore").textContent = best ? `Melhor resultado: ${best}% · بهترین نتیجه: ${toFaDigits(best)}٪` : "";
  };
  showBest();

  // order: question indices; optOrder[p]: option order for position p; picks[p]: chosen option index or null
  let order = [], optOrder = [], picks = [], cheats = [], pos = 0, wrong = [];

  const start = (indices) => {
    order = $("#shuffleQ").checked ? shuffle(indices) : indices.slice();
    optOrder = order.map((qi) => {
      let opts = QUESTIONS[qi].o.map((_, j) => j);
      if ($("#shuffleO").checked) {
        // keep "Todas as respostas..." answers last
        const last = opts.filter((j) => /^Todas as respostas/i.test(QUESTIONS[qi].o[j][0]));
        opts = shuffle(opts.filter((j) => !last.includes(j))).concat(last);
      }
      return opts;
    });
    picks = order.map(() => null);
    cheats = order.map(() => false);
    pos = 0; wrong = [];
    $("#quizStart").classList.add("hidden");
    $("#quizEnd").classList.add("hidden");
    $("#review").classList.add("hidden");
    $("#quizRun").classList.remove("hidden");
    render();
  };

  const score = () => picks.filter((p, i) => p !== null && p === QUESTIONS[order[i]].a).length;
  const answeredCount = () => picks.filter((p) => p !== null).length;

  const render = () => {
    const qi = order[pos], q = QUESTIONS[qi], pick = picks[pos];
    const card = $("#quizCard");
    card.className = "card" + (pick !== null ? " answered" : "");
    card.innerHTML = `
      <div class="q-head">
        <span class="q-num">${qi + 1}</span>
        <div class="q-text">${esc(q.q)}<div class="fa">${esc(q.fa)}</div></div>
        <button class="btn-fa-sm" title="Ver tradução em persa">فا</button>
      </div>
      <ul class="opts">${optOrder[pos].map((j) => {
        let cls = "";
        if (pick !== null) cls = j === q.a ? "correct" : j === pick ? "wrong" : "";
        else if (cheats[pos] && j === q.a) cls = "hint";
        return `<li class="opt ${cls}" data-j="${j}"><span class="dot"></span><div class="body">${esc(q.o[j][0])}<div class="fa">${esc(q.o[j][1])}</div></div></li>`;
      }).join("")}</ul>`;
    $("#qCounter").textContent = `Pergunta ${pos + 1} / ${order.length} · respondidas ${answeredCount()}`;
    $("#liveScore").textContent = `✓ ${score()}`;
    $("#progressBar").style.width = `${(answeredCount() / order.length) * 100}%`;
    $("#prevBtn").disabled = pos === 0;
    $("#cheatBtn").classList.toggle("on", cheats[pos]);
    $("#cheatBtn").disabled = pick !== null;
    $("#nextBtn").disabled = pos === order.length - 1;
    $("#dots").innerHTML = order.map((qi2, i) => {
      const p = picks[i];
      const cls = p === null ? "" : p === QUESTIONS[qi2].a ? "ok" : "bad";
      return `<button data-p="${i}" class="${cls}${i === pos ? " cur" : ""}${cheats[i] ? " cheat" : ""}">${i + 1}</button>`;
    }).join("");
  };

  const goTo = (p) => { if (p >= 0 && p < order.length) { pos = p; render(); } };

  $("#quizCard").addEventListener("click", (e) => {
    const li = e.target.closest(".opt");
    if (!li || picks[pos] !== null) return;
    picks[pos] = +li.dataset.j;
    render();
  });
  $("#dots").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) goTo(+b.dataset.p); });
  $("#cheatBtn").addEventListener("click", () => {
    if (picks[pos] !== null) return;
    cheats[pos] = !cheats[pos];
    render();
  });
  $("#prevBtn").addEventListener("click", () => goTo(pos - 1));
  $("#nextBtn").addEventListener("click", () => goTo(pos + 1));
  document.addEventListener("keydown", (e) => {
    if ($("#quizRun").classList.contains("hidden") || e.target.matches("input")) return;
    if (e.key === "ArrowLeft") goTo(pos - 1);
    if (e.key === "ArrowRight") goTo(pos + 1);
  });

  $("#finishBtn").addEventListener("click", () => {
    const left = order.length - answeredCount();
    if (left > 0 && !confirm(
      `Ainda tem ${left} pergunta(s) sem resposta — contam como erradas. Terminar?\n\n` +
      `${toFaDigits(left)} سؤال بی‌پاسخ مانده و اشتباه حساب می‌شود. پایان؟`)) return;
    finish();
  });

  const finish = () => {
    $("#quizRun").classList.add("hidden");
    $("#quizEnd").classList.remove("hidden");
    const s = score(), total = order.length, unanswered = total - answeredCount();
    wrong = order.filter((qi, i) => picks[i] !== QUESTIONS[qi].a); // wrong + unanswered
    const pct = Math.round((s / total) * 100);
    $("#finalPct").textContent = pct + "%";
    $(".ring").classList.toggle("bad", pct < 50);
    $("#endMsg").innerHTML = pct >= 50
      ? 'Parabéns! <span class="fa-inline">آفرین!</span>'
      : 'Continue a praticar <span class="fa-inline">به تمرین ادامه دهید</span>';
    $("#endDetail").innerHTML =
      `${s} certas · ${total - s - unanswered} erradas · ${unanswered} sem resposta (contam como erradas)<br>` +
      `<span class="fa-inline" dir="rtl">${toFaDigits(s)} درست · ${toFaDigits(total - s - unanswered)} اشتباه · ${toFaDigits(unanswered)} بی‌پاسخ (اشتباه حساب می‌شود)</span>`;
    const cheated = cheats.filter(Boolean).length;
    if (cheated) $("#endDetail").innerHTML +=
      `<br>👀 Usou a cola em ${cheated} pergunta(s) · <span class="fa-inline" dir="rtl">در ${toFaDigits(cheated)} سؤال تقلب کردید</span>`;
    $("#retryWrong").classList.toggle("hidden", wrong.length === 0);
    if (total === QUESTIONS.length) {
      const best = +localStorage.getItem("bestScore") || 0;
      if (pct > best) localStorage.setItem("bestScore", pct);
      showBest();
    }
    window.scrollTo(0, 0);
  };

  /* ---------- Review answers after finishing ---------- */
  let reviewFilter = "all";
  const renderReview = () => {
    $("#reviewList").innerHTML = order.map((qi, i) => {
      const q = QUESTIONS[qi], p = picks[i];
      const status = p === null ? "skip" : p === q.a ? "ok" : "bad";
      if (reviewFilter === "ok" && status !== "ok") return "";
      if (reviewFilter === "wrong" && status === "ok") return "";
      const tag = { ok: "✓ Certa · درست", bad: "✕ Errada · اشتباه", skip: "— Sem resposta · بی‌پاسخ" }[status];
      return `<article class="card">
        <div class="q-head">
          <span class="q-num">${i + 1}</span>
          <div class="q-text">${esc(q.q)}<div class="fa">${esc(q.fa)}</div></div>
          <span class="tag ${status}">${tag}</span>
          <button class="btn-fa-sm" title="Ver tradução em persa">فا</button>
        </div>
        <ul class="opts">${optOrder[i].map((j) => {
          const cls = j === q.a ? "correct" : j === p ? "wrong" : "";
          const mine = j === p ? '<span class="your">(a sua resposta · پاسخ شما)</span>' : "";
          return `<li class="opt ${cls}"><span class="dot"></span><div class="body">${esc(q.o[j][0])}${mine}<div class="fa">${esc(q.o[j][1])}</div></div></li>`;
        }).join("")}</ul>
      </article>`;
    }).join("") || '<p class="muted center">Nada aqui · چیزی نیست</p>';
  };
  $("#reviewBtn").addEventListener("click", () => {
    const open = $("#review").classList.toggle("hidden") === false;
    if (open) { renderReview(); $("#review").scrollIntoView({ behavior: "smooth" }); }
  });
  document.querySelectorAll(".review-filter .chip").forEach((c) =>
    c.addEventListener("click", () => {
      reviewFilter = c.dataset.f;
      document.querySelectorAll(".review-filter .chip").forEach((x) => x.classList.toggle("active", x === c));
      renderReview();
    }));

  $("#startBtn").addEventListener("click", () => start(QUESTIONS.map((_, i) => i)));
  $("#retryWrong").addEventListener("click", () => start(wrong));
  $("#restartBtn").addEventListener("click", () => {
    $("#quizEnd").classList.add("hidden");
    $("#review").classList.add("hidden");
    $("#quizStart").classList.remove("hidden");
  });
})();
