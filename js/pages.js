/* ==========================================================================
   MANALAGI DATA — PAGE-SPECIFIC INTERACTIVE CONTROLLERS
   Menjalankan logika interaktif sesuai halaman yang sedang dibuka user.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.MANALAGI_CONFIG;
  if (!cfg) return;

  const page = document.body.getAttribute('data-page');

  // ========================================================================
  // HALAMAN 1: BERANDA (index.html) — Simulator Waktu Keluarga & Otomasi
  // ========================================================================
  if (page === 'beranda') {
    const btnManual = document.getElementById('btnModeManual');
    const btnAuto = document.getElementById('btnModeAuto');
    const curvePath = document.getElementById('heroCurvePath');
    const areaPath = document.getElementById('heroAreaPath');
    const metricAdmin = document.getElementById('metricAdminHours');
    const metricFamily = document.getElementById('metricFamilyHours');
    const metricStatus = document.getElementById('metricStatusBadge');
    const simCaption = document.getElementById('heroSimCaption');

    function setHeroMode(mode) {
      if (!curvePath) return;
      if (mode === 'manual') {
        btnManual.classList.add('active');
        btnAuto.classList.remove('active');
        // Kurva naik-turun lambat & melelahkan
        curvePath.setAttribute('d', 'M 10 135 L 85 122 L 160 142 L 235 118 L 310 132 L 390 115');
        areaPath.setAttribute('d', 'M 10 135 L 85 122 L 160 142 L 235 118 L 310 132 L 390 115 L 390 170 L 10 170 Z');
        curvePath.setAttribute('stroke', '#fb7185');
        metricAdmin.textContent = '18 Jam / mgg';
        metricAdmin.style.color = '#fb7185';
        metricFamily.textContent = 'Minim (Lembur)';
        metricFamily.style.color = '#c7bdb1';
        metricStatus.textContent = 'Rekap Manual Excel & WA';
        metricStatus.style.borderColor = 'rgba(251, 113, 133, 0.35)';
        metricStatus.style.color = '#fb7185';
        simCaption.textContent =
          'Tanpa sistem data, pemilik usaha habis waktu menyalin nota, mencocokkan stok, dan menghitung margin tiap malam.';
      } else {
        btnAuto.classList.add('active');
        btnManual.classList.remove('active');
        // Kurva pertumbuhan manis & mulus ala Mangga Manalagi
        curvePath.setAttribute('d', 'M 10 145 C 90 138, 140 105, 210 78 C 280 52, 330 34, 390 20');
        areaPath.setAttribute('d', 'M 10 145 C 90 138, 140 105, 210 78 C 280 52, 330 34, 390 20 L 390 170 L 10 170 Z');
        curvePath.setAttribute('stroke', '#f59e0b');
        metricAdmin.textContent = '1,5 Jam / mgg';
        metricAdmin.style.color = '#fde047';
        metricFamily.textContent = '+16,5 Jam / mgg';
        metricFamily.style.color = '#10b981';
        metricStatus.textContent = 'Otomasi Manalagi Data Aktif';
        metricStatus.style.borderColor = 'rgba(16, 185, 129, 0.4)';
        metricStatus.style.color = '#10b981';
        simCaption.textContent =
          'Tim Manalagi Data menangani pembersihan, ETL, hitungan keuangan, & dashboard—Anda pulang tepat waktu bersama keluarga.';
      }
    }

    if (btnManual && btnAuto) {
      btnManual.addEventListener('click', () => setHeroMode('manual'));
      btnAuto.addEventListener('click', () => setHeroMode('auto'));
      setHeroMode('auto');
    }
  }

  // ========================================================================
  // HALAMAN 2: 7 LAYANAN (layanan.html) — Render Bento Grid & Filter Kategori
  // ========================================================================
  if (page === 'layanan') {
    const grid = document.getElementById('servicesBentoGrid');
    const filterBtns = document.querySelectorAll('[data-service-filter]');

    function renderServices(filter) {
      if (!grid) return;
      const items =
        filter === 'all'
          ? cfg.services
          : cfg.services.filter((svc) => svc.category === filter);

      grid.innerHTML = items
        .map((svc, idx) => {
          const cardClass = idx % 2 === 0 ? 'pebble-card' : 'pebble-card-alt';
          const spanClass = filter === 'all' ? svc.spanClass : 'bento-span-6';
          const deliverablesHtml = svc.deliverables
            .map((d) => `<li><span class="check-mango">✦</span> ${d}</li>`)
            .join('');

          const extraCta = svc.hasLabLink
            ? `<a href="rag-lab.html" class="btn btn-mango btn-sm">Uji RAG Keyword vs Semantic →</a>`
            : `<a href="harga.html?service=${svc.id}" class="btn btn-outline btn-sm">Cek Estimasi Harga →</a>`;

          return `
            <article class="${cardClass} service-card ${spanClass}">
              <div class="service-card-top">
                <span class="service-num mono">${svc.number}</span>
                <span class="service-cat">${svc.categoryLabel}</span>
              </div>
              <h2 class="service-title">${svc.title}</h2>
              <p class="service-tagline">${svc.tagline}</p>
              <p class="service-desc">${svc.description}</p>
              <ul class="service-list">${deliverablesHtml}</ul>
              <div class="service-example">
                <strong>Dampak Nyata:</strong> ${svc.umkmExample}
              </div>
              <div class="service-footer">
                ${extraCta}
              </div>
            </article>
          `;
        })
        .join('');
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderServices(btn.getAttribute('data-service-filter'));
      });
    });

    renderServices('all');
  }

  // ========================================================================
  // HALAMAN 3: RAG LAB (rag-lab.html) — Uji Perbandingan Keyword vs Semantic
  // ========================================================================
  if (page === 'rag-lab') {
    const scenarioTabs = document.getElementById('ragScenarioTabs');
    const queryBox = document.getElementById('ragActiveQuery');
    const kwTokens = document.getElementById('kwTokens');
    const kwLatency = document.getElementById('kwLatency');
    const kwScore = document.getElementById('kwScore');
    const kwAnswer = document.getElementById('kwAnswer');
    const kwVerdict = document.getElementById('kwVerdict');

    const semConcepts = document.getElementById('semConcepts');
    const semLatency = document.getElementById('semLatency');
    const semScore = document.getElementById('semScore');
    const semAnswer = document.getElementById('semAnswer');
    const semVerdict = document.getElementById('semVerdict');

    function renderRagScenario(scenarioId) {
      const sc = cfg.ragScenarios.find((s) => s.id === scenarioId) || cfg.ragScenarios[0];
      if (!sc || !queryBox) return;

      queryBox.textContent = `"${sc.userQuery}"`;

      kwTokens.innerHTML = sc.keywordResult.matchedTokens
        .map((t) => `<span class="token-pill token-kw">${t}</span>`)
        .join('');
      kwLatency.textContent = sc.keywordResult.latency;
      kwScore.textContent = sc.keywordResult.accuracyScore;
      kwAnswer.textContent = sc.keywordResult.answer;
      kwVerdict.textContent = sc.keywordResult.verdict;

      semConcepts.innerHTML = sc.semanticResult.matchedConcepts
        .map((c) => `<span class="token-pill token-sem">${c}</span>`)
        .join('');
      semLatency.textContent = sc.semanticResult.latency;
      semScore.textContent = sc.semanticResult.accuracyScore;
      semAnswer.textContent = sc.semanticResult.answer;
      semVerdict.textContent = sc.semanticResult.verdict;
    }

    if (scenarioTabs) {
      scenarioTabs.innerHTML = cfg.ragScenarios
        .map(
          (sc, i) => `
          <button type="button" class="seg-pill ${i === 0 ? 'active' : ''}" data-sc-id="${sc.id}">
            ${sc.label}
          </button>
        `
        )
        .join('');

      scenarioTabs.querySelectorAll('[data-sc-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          scenarioTabs.querySelectorAll('[data-sc-id]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderRagScenario(btn.getAttribute('data-sc-id'));
        });
      });

      renderRagScenario(cfg.ragScenarios[0].id);
    }
  }

  // ========================================================================
  // HALAMAN 4: HARGA & KALKULATOR (harga.html) — 3 Segmen + Kalkulator Biaya
  // ========================================================================
  if (page === 'harga') {
    let activeSegment = 'umkm';
    const segBtns = document.querySelectorAll('[data-segment]');
    const segBadge = document.getElementById('segmentBadge');
    const segDesc = document.getElementById('segmentSubtitle');
    const plansGrid = document.getElementById('pricingPlansGrid');
    const addonChecks = document.querySelectorAll('.addon-checkbox');
    const totalDisplay = document.getElementById('estimatorTotal');
    const breakdownList = document.getElementById('estimatorBreakdown');
    const sendEstWaBtn = document.getElementById('sendEstimateWa');

    const addonLabels = {
      'analisis-data': '01. Analisis Data',
      'pembersihan-data': '02. Pembersihan Data',
      'transformasi-data': '03. Transformasi Data',
      'integrasi-etl': '04. Integrasi ETL',
      'machine-learning': '05. Analisis Machine Learning',
      'rag-keyword': '06A. Integrasi AI — RAG Keyword Search',
      'rag-semantic': '06B. Integrasi AI — RAG Semantic Search',
      'business-intelligence': '07. Business Intelligence Dashboard'
    };

    function formatRupiah(num) {
      return 'Rp ' + num.toLocaleString('id-ID');
    }

    function updateCalculator() {
      const segData = cfg.pricingSegments[activeSegment];
      if (!segData || !totalDisplay) return;

      let total = 0;
      const selectedItems = [];

      addonChecks.forEach((cb) => {
        const key = cb.value;
        const rate = segData.addonRates[key] || 0;
        const priceTag = document.querySelector(`[data-addon-price="${key}"]`);
        if (priceTag) {
          priceTag.textContent = formatRupiah(rate);
        }
        if (cb.checked) {
          total += rate;
          selectedItems.push({ label: addonLabels[key], rate });
        }
      });

      totalDisplay.textContent = formatRupiah(total);

      if (selectedItems.length === 0) {
        breakdownList.innerHTML =
          '<li class="empty-note">Centang layanan di sebelah kiri untuk menghitung estimasi biaya proyek Anda.</li>';
      } else {
        breakdownList.innerHTML = selectedItems
          .map(
            (item) => `
            <li>
              <span>${item.label}</span>
              <strong class="mono">${formatRupiah(item.rate)}</strong>
            </li>
          `
          )
          .join('');
      }

      if (sendEstWaBtn) {
        const summaryText =
          selectedItems.length > 0
            ? selectedItems.map((i) => `- ${i.label} (${formatRupiah(i.rate)})`).join('\n')
            : '- Konsultasi paket rekomendasi';
        const msg = encodeURIComponent(
          `Halo ${cfg.brandName}! Saya dari segmen *${segData.name}* tertarik dengan estimasi layanan:\n${summaryText}\nTotal Estimasi: *${formatRupiah(total)}*. Boleh kita diskusikan?`
        );
        sendEstWaBtn.href = `https://wa.me/${cfg.whatsappNumber}?text=${msg}`;
      }
    }

    function renderSegment(segKey) {
      activeSegment = segKey;
      const segData = cfg.pricingSegments[segKey];
      if (!segData || !plansGrid) return;

      segBadge.textContent = segData.badge;
      segDesc.textContent = segData.subtitle;

      plansGrid.innerHTML = segData.plans
        .map((plan, i) => {
          const cardStyle = plan.featured ? 'pebble-card plan-featured' : i % 2 === 0 ? 'pebble-card-alt' : 'pebble-card';
          const featuresHtml = plan.features
            .map((f) => `<li><span class="check-mango">✓</span> ${f}</li>`)
            .join('');
          const waMsg = encodeURIComponent(
            `Halo ${cfg.brandName}, saya tertarik dengan *${plan.tier}* untuk segmen *${segData.name}* (${plan.price}).`
          );

          return `
            <article class="${cardStyle}">
              ${plan.featured ? '<span class="featured-ribbon">Rekomendasi Terbaik</span>' : ''}
              <h3 class="plan-name">${plan.tier}</h3>
              <div class="plan-price-row">
                <span class="plan-price">${plan.price}</span>
                <span class="plan-unit">${plan.unit}</span>
              </div>
              <p class="plan-desc">${plan.desc}</p>
              <ul class="plan-features">${featuresHtml}</ul>
              <a href="https://wa.me/${cfg.whatsappNumber}?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="btn ${
            plan.featured ? 'btn-mango' : 'btn-outline'
          }" style="width:100%; margin-top:auto;">
                Pilih Paket Ini
              </a>
            </article>
          `;
        })
        .join('');

      updateCalculator();
    }

    // Mencegah pemilihan ganda antara RAG Keyword dan RAG Semantic secara bersamaan
    const cbRagKw = document.getElementById('addonRagKw');
    const cbRagSem = document.getElementById('addonRagSem');
    if (cbRagKw && cbRagSem) {
      cbRagKw.addEventListener('change', () => {
        if (cbRagKw.checked) cbRagSem.checked = false;
        updateCalculator();
      });
      cbRagSem.addEventListener('change', () => {
        if (cbRagSem.checked) cbRagKw.checked = false;
        updateCalculator();
      });
    }

    addonChecks.forEach((cb) => {
      if (cb.id !== 'addonRagKw' && cb.id !== 'addonRagSem') {
        cb.addEventListener('change', updateCalculator);
      }
    });

    segBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        segBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderSegment(btn.getAttribute('data-segment'));
      });
    });

    // Cek parameter URL ?service=... jika datang dari halaman layanan
    const params = new URLSearchParams(window.location.search);
    const preselect = params.get('service');
    if (preselect) {
      addonChecks.forEach((cb) => {
        if (cb.value === preselect) cb.checked = true;
      });
    }

    renderSegment('umkm');
  }

  // ========================================================================
  // HALAMAN 5: KONSULTASI (konsultasi.html) — Form Brief & Pratinjau WhatsApp
  // ========================================================================
  if (page === 'konsultasi') {
    const form = document.getElementById('consultForm');
    const previewBox = document.getElementById('briefPreviewText');
    const copyBtn = document.getElementById('copyBriefBtn');

    function buildBriefText() {
      const name = document.getElementById('inputName')?.value.trim() || '[Nama Anda]';
      const biz = document.getElementById('inputBusiness')?.value.trim() || '[Nama Usaha]';
      const seg = document.getElementById('inputSegment')?.value || 'UMKM / MSMEs';
      const priority = document.getElementById('inputPriority')?.value || 'Analisis Data & Dashboard BI';
      const notes =
        document.getElementById('inputNotes')?.value.trim() ||
        'Ingin merapikan pencatatan dan menghemat waktu operasional harian.';

      return `Halo ${cfg.brandName}! 👋

Perkenalkan, saya *${name}* dari *${biz}* (Segmen: ${seg}).
Fokus kebutuhan kami saat ini: *${priority}*.

Cerita singkat kondisi usaha:
"${notes}"

Kapan kita bisa diskusi santai 15 menit?`;
    }

    if (form && previewBox) {
      const refreshPreview = () => {
        previewBox.textContent = buildBriefText();
      };

      form.addEventListener('input', refreshPreview);
      form.addEventListener('change', refreshPreview);
      refreshPreview();

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const encoded = encodeURIComponent(buildBriefText());
        window.open(`https://wa.me/${cfg.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
      });

      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          navigator.clipboard?.writeText(buildBriefText());
          const orig = copyBtn.textContent;
          copyBtn.textContent = '✓ Teks Brief Tersalin!';
          setTimeout(() => {
            copyBtn.textContent = orig;
          }, 2200);
        });
      }
    }
  }
});
