const FALLBACK_ORDER_DATA = {
  number: "853933",
  paymentStatus: "unpaid",
  processedCount: 9,
  totalCount: 10,
  currency: "RUB",
  totalKopecks: 13178600,
  payer: {
    name: "ООО Учебный покупатель",
    inn: "0000000000",
    kpp: "000000000",
    address: "Учебный адрес, дом 0",
    email: "buyer@example.com",
    isFictional: true,
    note: "Вымышленные учебные реквизиты. Не для реальных платежей."
  },
  invoice: {
    number: "DEMO-853933",
    filename: "invoice-demo.pdf",
    url: "./invoice-demo.pdf",
    isTraining: true,
    note: "Учебный счёт. Не для реальных платежей."
  },
  items: [
    {
      id: 1,
      clientName: "Труба НПВХ для наружной канализации SN4 Ду110, 3 м",
      supplierName: "Труба ПВХ Sinikon DN110×3,2 SN4, 3000 мм",
      supplierSku: "DEMO-001",
      quantity: 8,
      unit: "шт.",
      unitPriceKopecks: 203800,
      lineTotalKopecks: 1630400,
      shippingEta: "2-3 рабочих дня после оплаты",
      status: "matched"
    },
    {
      id: 2,
      clientName: "Труба НПВХ SN4 Ду110, 2 м",
      supplierName: "Труба ПВХ для наружной канализации DN110 SN4, 2000 мм",
      supplierSku: "DEMO-002",
      quantity: 32,
      unit: "шт.",
      unitPriceKopecks: 90500,
      lineTotalKopecks: 2896000,
      shippingEta: "2-3 рабочих дня после оплаты",
      status: "matched"
    },
    {
      id: 3,
      clientName: "Отвод DN110 45°",
      supplierName: "Отвод ПВХ для наружной канализации DN110, 45°",
      supplierSku: "DEMO-003",
      quantity: 12,
      unit: "шт.",
      unitPriceKopecks: 41000,
      lineTotalKopecks: 492000,
      shippingEta: "2-3 рабочих дня после оплаты",
      status: "matched"
    },
    {
      id: 4,
      clientName: "Отвод DN110 87°",
      supplierName: "Отвод ПВХ для наружной канализации DN110, 87°",
      supplierSku: "DEMO-004",
      quantity: 10,
      unit: "шт.",
      unitPriceKopecks: 45500,
      lineTotalKopecks: 455000,
      shippingEta: "2-3 рабочих дня после оплаты",
      status: "matched"
    },
    {
      id: 5,
      clientName: "Тройник DN110 45°",
      supplierName: "Тройник ПВХ для наружной канализации DN110, 45°",
      supplierSku: "DEMO-005",
      quantity: 6,
      unit: "шт.",
      unitPriceKopecks: 98000,
      lineTotalKopecks: 588000,
      shippingEta: "2-3 рабочих дня после оплаты",
      status: "matched"
    },
    {
      id: 6,
      clientName: "Муфта DN110",
      supplierName: "Муфта ПВХ соединительная для наружной канализации DN110",
      supplierSku: "DEMO-006",
      quantity: 14,
      unit: "шт.",
      unitPriceKopecks: 26500,
      lineTotalKopecks: 371000,
      shippingEta: "2-3 рабочих дня после оплаты",
      status: "matched"
    },
    {
      id: 7,
      clientName: "Заглушка DN110",
      supplierName: "Заглушка ПВХ для наружной канализации DN110",
      supplierSku: "DEMO-007",
      quantity: 8,
      unit: "шт.",
      unitPriceKopecks: 19000,
      lineTotalKopecks: 152000,
      shippingEta: "2-3 рабочих дня после оплаты",
      status: "matched"
    },
    {
      id: 8,
      clientName: "Труба DN160, 3 м",
      supplierName: "Труба ПВХ для наружной канализации DN160 SN4, 3000 мм",
      supplierSku: "DEMO-008",
      quantity: 10,
      unit: "шт.",
      unitPriceKopecks: 487000,
      lineTotalKopecks: 4870000,
      shippingEta: "5-7 рабочих дней после оплаты",
      status: "matched"
    },
    {
      id: 9,
      clientName: "Клапан обратный DN110",
      supplierName: "Клапан обратный канализационный DN110",
      supplierSku: "DEMO-009",
      quantity: 2,
      unit: "шт.",
      unitPriceKopecks: 862100,
      lineTotalKopecks: 1724200,
      shippingEta: "5-7 рабочих дней после оплаты",
      status: "matched"
    },
    {
      id: 10,
      clientName: "Тройник DN160/110 45°",
      supplierName: null,
      supplierSku: null,
      quantity: 4,
      unit: "шт.",
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
      status: "pending"
    }
  ]
};

let orderData = FALLBACK_ORDER_DATA;
let currentStage = "matching";
let currentFilter = "all";

function getStagesConfig(data) {
  const num = data.number || "853933";
  const invNum = data.invoice?.number || `DEMO-${num}`;
  const email = data.payer?.email || "buyer@example.com";
  const matched = data.processedCount ?? data.items.filter(i => i.status === "matched").length;
  const total = data.totalCount ?? data.items.length;
  const pendingItem = data.items.find(i => i.status === "pending");
  const pendingHint = pendingItem
    ? `Позиция №${pendingItem.id} («${pendingItem.clientName}», ${pendingItem.quantity} ${pendingItem.unit})`
    : "Оставшиеся позиции";

  return {
    received: {
      procText: "Заявка принята в работу",
      procClass: "info",
      payText: "Счёт не выставлен",
      payClass: "warning",
      desc: `Ваша заявка №${num} зарегистрирована в системе и передана менеджеру отдела продаж. Сейчас специалисты проверяют наличие позиций на складах и запрашивают цены у поставщиков.`,
      nextStep: "Никаких действий сейчас не требуется. Как только позиции будут подобраны, здесь появятся цены, сроки отгрузки и счёт на оплату.",
      totalLabel: "Предварительная сумма заявки",
      totalValue: "Расчёт выполняется...",
      showPrelimAlert: false,
      invoiceEnabled: false,
      itemsSummary: `Принято ${total} позиций • Идёт первичная проценка номенклатуры`
    },
    matching: {
      procText: `Подбор позиций (${matched} из ${total})`,
      procClass: "info",
      payText: data.paymentStatus === "paid" ? "Оплачено" : "Не оплачено",
      payClass: data.paymentStatus === "paid" ? "success" : "danger",
      desc: `Менеджер обработал ${matched} из ${total} позиций вашей заявки и подобрал товары поставщиков. ${pendingHint} ещё ожидает подтверждения цены и сроков от поставщика.`,
      nextStep: "Вы можете проверить подобранные аналоги и скачать предварительный PDF-счёт. Если хотите оплатить весь заказ одним счётом, дождитесь подбора оставшейся позиции.",
      totalLabel: "Предварительный итог по подобранным позициям",
      totalValue: null,
      showPrelimAlert: true,
      invoiceEnabled: true,
      itemsSummary: `Подобрано ${matched} из ${total} позиций • ${total - matched} позиция ожидает предложения поставщика`
    },
    ready: {
      procText: `Подбор завершён (${total} из ${total})`,
      procClass: "success",
      payText: "Ожидает оплаты",
      payClass: "warning",
      desc: `Все ${total} позиций согласованы и включены в финальное коммерческое предложение. Цены и резерв на складе зафиксированы на 3 рабочих дня.`,
      nextStep: `Скачайте счёт на оплату (${invNum}) и передайте его в бухгалтерию. Отгрузка начнётся сразу после поступления оплаты.`,
      totalLabel: "Итого к оплате по счёту",
      totalValue: null,
      showPrelimAlert: false,
      invoiceEnabled: true,
      itemsSummary: `Подобраны все ${total} позиций • Сумма зафиксирована`
    },
    paid: {
      procText: "Передано в отгрузку",
      procClass: "success",
      payText: "Оплачено",
      payClass: "success",
      desc: `Оплата по счёту ${invNum} получена. Товары со сроком 2–3 рабочих дня уже комплектуются на складе, позиции со сроком 5–7 дней заказаны под ваш резерв.`,
      nextStep: `Ожидайте уведомление о готовности к отгрузке или трек-номер транспортной компании на email ${email}.`,
      totalLabel: "Оплачено по счёту",
      totalValue: null,
      showPrelimAlert: false,
      invoiceEnabled: true,
      itemsSummary: "Заказ оплачен • Комплектация согласно срокам отгрузки"
    }
  };
}

function formatMoney(kopecks) {
  if (kopecks === null || kopecks === undefined) return "—";
  const rubles = kopecks / 100;
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(rubles) + " ₽";
}

function hydrateStaticFields(data) {
  const num = data.number || "853933";
  document.title = `Кабинет покупателя — Заявка №${num}`;

  const h1 = document.querySelector("h1");
  if (h1) h1.textContent = `Заявка №${num}`;

  const breadcrumbStrong = document.querySelector(".breadcrumbs strong");
  if (breadcrumbStrong) breadcrumbStrong.textContent = `Заявка №${num}`;

  if (data.payer) {
    const trainingBadge = document.querySelector(".training-badge");
    if (trainingBadge && data.payer.note) {
      trainingBadge.textContent = data.payer.note;
    }

    const dds = document.querySelectorAll(".requisites-grid dd");
    if (dds.length >= 4) {
      dds[0].textContent = data.payer.name || "ООО Учебный покупатель";
      dds[1].textContent = `${data.payer.inn || "0000000000"} / ${data.payer.kpp || "000000000"}`;
      dds[2].textContent = data.payer.address || "Учебный адрес, дом 0";
      dds[3].textContent = data.payer.email || "buyer@example.com";
    }
  }

  if (data.invoice) {
    const invNum = data.invoice.number || `DEMO-${num}`;
    const filename = data.invoice.filename || "invoice-demo.pdf";
    const pdfHref = `./${filename}`;

    const vatNote = document.querySelector(".vat-note");
    if (vatNote) {
      vatNote.innerHTML = `Отдельное начисление НДС не предусмотрено • Счёт № <strong>${invNum}</strong>`;
    }

    const dlBtn = document.getElementById("downloadInvoiceBtn");
    const openBtn = document.getElementById("openInvoiceBtn");
    if (dlBtn) {
      dlBtn.href = pdfHref;
      dlBtn.setAttribute("download", filename);
      dlBtn.textContent = `Скачать PDF-счёт (${invNum})`;
    }
    if (openBtn) {
      openBtn.href = pdfHref;
    }
  }

  const matchedCount = data.items.filter(i => i.status === "matched").length;
  const pendingCount = data.items.filter(i => i.status === "pending").length;
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (filterBtns.length >= 3) {
    filterBtns[0].textContent = `Все (${data.items.length})`;
    filterBtns[1].textContent = `Подобранные (${matchedCount})`;
    filterBtns[2].textContent = `Ожидают подбора (${pendingCount})`;
  }
}

function renderTable() {
  const tbody = document.getElementById("itemsTableBody");
  tbody.innerHTML = "";

  const filteredItems = orderData.items.filter(item => {
    if (currentFilter === "matched") return item.status === "matched";
    if (currentFilter === "pending") return item.status === "pending";
    return true;
  });

  filteredItems.forEach(item => {
    const isPending = item.status === "pending" && (currentStage === "matching" || currentStage === "received");
    const isReceived = currentStage === "received";

    const tr = document.createElement("tr");
    if (isPending && !isReceived) tr.className = "pending-row";

    let supplierBlock = "";
    if (isReceived) {
      supplierBlock = `<div class="supplier-name" style="color: var(--text-muted); font-weight: 400;">Подбирается предложение поставщика...</div>`;
    } else if (item.status === "matched") {
      supplierBlock = `
        <div class="supplier-name">${item.supplierName}</div>
        <span class="sku-tag">Арт. ${item.supplierSku}</span>
      `;
    } else {
      supplierBlock = `
        <div class="supplier-name" style="color: var(--warning-text);">Ожидает подбора поставщика</div>
        <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">Не включено в расчёт текущего итога</div>
      `;
    }

    const priceText = isReceived
      ? "Уточняется"
      : (item.status === "matched" ? formatMoney(item.unitPriceKopecks) : "Цена уточняется");

    const totalText = isReceived
      ? "—"
      : (item.status === "matched" ? formatMoney(item.lineTotalKopecks) : "Не рассчитано");

    let statusCell = "";
    if (isReceived) {
      statusCell = `<span class="badge badge-pending">В обработке</span>`;
    } else if (item.status === "matched") {
      const etaLabel = currentStage === "paid" && item.shippingEta
        ? item.shippingEta.replace("после оплаты", "с момента оплаты")
        : (item.shippingEta || "Уточняется");
      statusCell = `
        <span class="badge badge-matched">Подобрано</span>
        <span class="eta-text">${etaLabel}</span>
      `;
    } else {
      statusCell = `
        <span class="badge badge-pending">Ожидает подбора</span>
        <span class="eta-text">Срок уточняется</span>
      `;
    }

    tr.innerHTML = `
      <td data-label="№"><strong>${item.id}</strong></td>
      <td data-label="Товар">
        <div class="client-name">Запрос: ${item.clientName}</div>
        ${supplierBlock}
      </td>
      <td class="num-col" data-label="Кол-во">${item.quantity} ${item.unit}</td>
      <td class="num-col" data-label="Цена за ед.">${priceText}</td>
      <td class="num-col" data-label="Сумма"><strong>${totalText}</strong></td>
      <td data-label="Статус и отгрузка">${statusCell}</td>
    `;

    tbody.appendChild(tr);
  });
}

function renderStage() {
  const stages = getStagesConfig(orderData);
  const cfg = stages[currentStage];
  const calculatedKopecks = orderData.totalKopecks ?? orderData.items.reduce((acc, item) => acc + (item.lineTotalKopecks || 0), 0);
  const formattedTotal = formatMoney(calculatedKopecks);

  const procBadge = document.getElementById("procStatusBadge");
  procBadge.textContent = cfg.procText;
  procBadge.className = `pill-value ${cfg.procClass}`;

  const payBadge = document.getElementById("payStatusBadge");
  payBadge.textContent = cfg.payText;
  payBadge.className = `pill-value ${cfg.payClass}`;

  document.getElementById("statusDescription").textContent = cfg.desc;
  document.getElementById("nextStepText").textContent = cfg.nextStep;
  document.getElementById("totalLabel").textContent = cfg.totalLabel;
  document.getElementById("totalAmount").textContent = cfg.totalValue || formattedTotal;
  document.getElementById("itemsSummaryText").textContent = cfg.itemsSummary;

  const prelimAlert = document.getElementById("prelimAlert");
  prelimAlert.style.display = cfg.showPrelimAlert ? "block" : "none";

  const dlBtn = document.getElementById("downloadInvoiceBtn");
  const openBtn = document.getElementById("openInvoiceBtn");
  if (cfg.invoiceEnabled) {
    dlBtn.classList.remove("disabled");
    openBtn.classList.remove("disabled");
  } else {
    dlBtn.classList.add("disabled");
    openBtn.classList.add("disabled");
  }

  const footerLabel = document.getElementById("footerSummaryLabel");
  const footerTotal = document.getElementById("footerTotalAmount");
  const matched = orderData.processedCount ?? orderData.items.filter(i => i.status === "matched").length;
  const total = orderData.totalCount ?? orderData.items.length;
  const invNum = orderData.invoice?.number || `DEMO-${orderData.number}`;

  if (currentStage === "received") {
    footerLabel.textContent = `Итого по заявке (${total} позиций):`;
    footerTotal.textContent = "Ожидает расчёта";
  } else if (currentStage === "matching") {
    footerLabel.textContent = `Итого по ${matched} подобранным позициям (без позиции №10):`;
    footerTotal.textContent = `${formattedTotal} (предварительно)`;
  } else {
    footerLabel.textContent = `Итого по счёту ${invNum}:`;
    footerTotal.textContent = formattedTotal;
  }

  renderTable();
}

async function initApp() {
  try {
    const response = await fetch("./order.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const loadedJson = await response.json();
    if (loadedJson && Array.isArray(loadedJson.items)) {
      orderData = loadedJson;
    }
  } catch (err) {
    console.warn("Не удалось загрузить ./order.json через fetch, используется встроенный fallback:", err.message);
    orderData = FALLBACK_ORDER_DATA;
  }

  hydrateStaticFields(orderData);
  renderStage();
}

document.getElementById("stageButtons").addEventListener("click", e => {
  const btn = e.target.closest(".demo-btn");
  if (!btn) return;
  document.querySelectorAll(".demo-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentStage = btn.dataset.stage;
  renderStage();
});

document.getElementById("filterTabs").addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderTable();
});

initApp();
