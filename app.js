// Thailand Buddhist Holy Days (Wan Phra / Uposatha) for 2026 (B.E. 2569)
// Source used: Thai PBS NOW "ปฏิทินวันพระ 2569" (ครบ 12 เดือน)

const DAYS_2026_TH = [
    // JAN
    { date:"2026-01-03", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-01-11", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-01-18", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-01-26", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
  
    // FEB
    { date:"2026-02-02", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-02-10", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-02-16", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-02-24", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
  
    // MAR
    { date:"2026-03-03", type:"festival", titleTH:"วันมาฆบูชา (วันพระ)", titleEN:"Magha Puja (Uposatha)" },
    { date:"2026-03-11", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-03-18", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-03-26", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
  
    // APR
    { date:"2026-04-02", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-04-10", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-04-16", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-04-24", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
  
    // MAY
    { date:"2026-05-01", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-05-09", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-05-16", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-05-24", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-05-31", type:"festival", titleTH:"วันวิสาขบูชา (วันพระ)", titleEN:"Visakha Puja (Uposatha)" },
  
    // JUN
    { date:"2026-06-08", type:"festival", titleTH:"วันอัฏฐมีบูชา (วันพระ)", titleEN:"Atthami Puja (Uposatha)" },
    { date:"2026-06-14", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-06-22", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-06-29", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
  
    // JUL
    { date:"2026-07-07", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-07-14", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-07-22", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-07-29", type:"festival", titleTH:"วันอาสาฬหบูชา (วันพระ)", titleEN:"Asalha Puja (Uposatha)" },
    { date:"2026-07-30", type:"festival", titleTH:"วันเข้าพรรษา", titleEN:"Khao Phansa (Buddhist Lent begins)" },
  
    // AUG
    { date:"2026-08-06", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-08-13", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-08-21", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-08-28", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
  
    // SEP
    { date:"2026-09-05", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-09-11", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-09-19", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-09-26", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
  
    // OCT
    { date:"2026-10-04", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-10-11", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-10-19", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-10-26", type:"festival", titleTH:"วันออกพรรษา (วันพระ)", titleEN:"Ok Phansa (Uposatha)" },
  
    // NOV
    { date:"2026-11-03", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-11-09", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-11-17", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-11-24", type:"festival", titleTH:"วันลอยกระทง (วันพระ)", titleEN:"Loy Krathong (Uposatha)" },
  
    // DEC
    { date:"2026-12-02", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-12-09", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-12-17", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
    { date:"2026-12-24", type:"uposatha", titleTH:"วันพระ", titleEN:"Uposatha" },
  ];
  
  // ---------- UI ----------
  const $ = (sel) => document.querySelector(sel);
  const listEl = $("#list");
  const searchEl = $("#search");
  const monthEl = $("#month");
  const typeEl = $("#type");
  const resetEl = $("#reset");
  const countEl = $("#count");
  
  function pad2(n){ return String(n).padStart(2, "0"); }
  
  function toParts(iso){
    const [y,m,d] = iso.split("-").map(Number);
    return { y, m, d };
  }
  
  // Parse as local date (avoid timezone shifts)
  function toLocalDate(iso){
    const {y,m,d} = toParts(iso);
    return new Date(y, m-1, d);
  }
  
  function formatDateTH(iso){
    const dt = toLocalDate(iso);
    return dt.toLocaleDateString("th-TH", { weekday:"short", year:"numeric", month:"short", day:"numeric" });
  }
  
  function isToday(iso){
    const dt = toLocalDate(iso);
    const now = new Date();
    return dt.getFullYear()===now.getFullYear()
      && dt.getMonth()===now.getMonth()
      && dt.getDate()===now.getDate();
  }
  
  function initMonths(){
    const months = [
      { val:"", label:"ทุกเดือน" },
      { val:"1", label:"ม.ค." }, { val:"2", label:"ก.พ." }, { val:"3", label:"มี.ค." }, { val:"4", label:"เม.ย." },
      { val:"5", label:"พ.ค." }, { val:"6", label:"มิ.ย." }, { val:"7", label:"ก.ค." }, { val:"8", label:"ส.ค." },
      { val:"9", label:"ก.ย." }, { val:"10", label:"ต.ค." }, { val:"11", label:"พ.ย." }, { val:"12", label:"ธ.ค." },
    ];
    monthEl.innerHTML = months.map(m => `<option value="${m.val}">${m.label}</option>`).join("");
  
    // default: current month
    const now = new Date();
    monthEl.value = String(now.getMonth() + 1);
  }
  
  function getFiltered(){
    const q = searchEl.value.trim().toLowerCase();
    const mm = monthEl.value; // "" or 1..12
    const ty = typeEl.value;  // "" | uposatha | festival
  
    let data = [...DAYS_2026_TH].sort((a,b)=>a.date.localeCompare(b.date));
  
    if (mm){
      const m2 = pad2(Number(mm));
      data = data.filter(x => x.date.slice(5,7) === m2);
    }
    if (ty){
      data = data.filter(x => x.type === ty);
    }
    if (q){
      data = data.filter(x =>
        (x.titleTH||"").toLowerCase().includes(q) ||
        (x.titleEN||"").toLowerCase().includes(q) ||
        x.date.includes(q)
      );
    }
    return data;
  }
  
  function render(){
    const data = getFiltered();
    countEl.textContent = `พบ ${data.length} รายการ`;
  
    if (!data.length){
      listEl.innerHTML = `<div class="empty">ไม่พบข้อมูลตามตัวกรองที่เลือก</div>`;
      return;
    }
  
    listEl.innerHTML = data.map(item => {
      const today = isToday(item.date);
      const badgeClass = item.type === "festival" ? "badge festival" : "badge";
      const badgeText = item.type === "festival" ? "วันสำคัญ" : "วันพระ";
      const { y, m } = toParts(item.date);
  
      return `
        <article class="card" data-iso="${item.date}" title="Click to copy ISO date">
          <div class="top">
            <div class="dt">${formatDateTH(item.date)}${today ? " • วันนี้" : ""}</div>
            <div class="${badgeClass} ${today ? "today" : ""}">${badgeText}</div>
          </div>
          <div class="meta">
            <div><strong>${item.titleTH}</strong></div>
            <div>${item.titleEN}</div>
          </div>
          <div class="row">
            <span class="chip">Year: ${y}</span>
            <span class="chip">Month: ${m}</span>
            <span class="chip">ISO: ${item.date}</span>
          </div>
        </article>
      `;
    }).join("");
  
    // click-to-copy
    listEl.querySelectorAll(".card").forEach(card => {
      card.addEventListener("click", async () => {
        const iso = card.getAttribute("data-iso");
        try{
          await navigator.clipboard.writeText(iso);
          card.style.transform = "translateY(-1px) scale(0.99)";
          setTimeout(()=>card.style.transform="", 120);
        }catch(e){
          // ignore (clipboard may be blocked)
          alert("Copy failed: " + iso);
        }
      });
    });
  }
  
  searchEl.addEventListener("input", render);
  monthEl.addEventListener("change", render);
  typeEl.addEventListener("change", render);
  resetEl.addEventListener("click", () => {
    searchEl.value = "";
    monthEl.value = "";
    typeEl.value = "";
    render();
  });
  
  initMonths();
  render();
  