const FREE_SHIPPING_THRESHOLD = 299.0;

const angleLabels = [
  "1/8 · 0° FRENTE",
  "2/8 · 45° FRONTAL DIR.",
  "3/8 · 90° PERFIL DIR.",
  "4/8 · 135° COSTAS DIR.",
  "5/8 · 180° COSTAS",
  "6/8 · 225° COSTAS ESQ.",
  "7/8 · 270° PERFIL ESQ.",
  "8/8 · 315° FRONTAL ESQ."
];

const products = [
  {
    id: 1,
    slug: "tshirt",
    name: "Camiseta Raglan Dry-Tech",
    category: "masculino",
    description: "Malha fria de alta densidade com assinatura minimalista na manga.",
    fullDescription:
      "Desenvolvida para treinos de alta intensidade, a Camiseta Raglan Dry-Tech combina corte anatômico nos ombros com microfibras de poliamida que dissipam o calor rapidamente. Acabamento fosco anti-odor com símbolo LYNX em micro-relevo prateado no peito e assinatura na manga.",
    price: 169.90,
    installments: "em até 3x de R$ 56,63 sem juros",
    sizes: ["P", "M", "G", "GG"],
    selectedSize: "M",
    selectedColor: "preto",
    specs: [
      { label: "Composição", value: "90% Poliamida · 10% Elastano" },
      { label: "Modelagem", value: "Athletic Fit Raglan" },
      { label: "Tecnologia", value: "Dry-Tech · UV 50+ · Anti-Odor" },
      { label: "Acabamento", value: "Micro-Relevo Prata Fosco" }
    ],
    colors: [
      { key: "preto", name: "Preto Fosco", hex: "#141518", image: "assets/lynx-tshirt.jpg" },
      { key: "verde", name: "Verde Escuro", hex: "#133822", image: "assets/lynx-tshirt-green.jpg" },
      { key: "marinho", name: "Azul Marinho", hex: "#122444", image: "assets/lynx-tshirt-navy.jpg" }
    ]
  },
  {
    id: 2,
    slug: "short-2em1",
    name: "Short 2 em 1 Stealth Performance",
    category: "masculino",
    description: "Short externo leve com bermuda térmica interna de compressão e bolso oculto.",
    fullDescription:
      "Construído para máxima mobilidade em treinos de perna, corrida e cross-training. O Short 2 em 1 Stealth possui camada externa em tecido tecnológico hidro-repelente com fendas laterais e liner interno de compressão que evita atrito e mantém o celular firme.",
    price: 179.90,
    installments: "em até 3x de R$ 59,96 sem juros",
    sizes: ["P", "M", "G", "GG"],
    selectedSize: "M",
    selectedColor: "preto",
    specs: [
      { label: "Composição", value: "88% Poliamida · 12% Elastano" },
      { label: "Construção", value: "Dupla Camada 2 em 1 (5 Polegadas)" },
      { label: "Funcionalidade", value: "Bolso Interno Anti-Impacto" },
      { label: "Acabamento", value: "Cós Anatômico + Fenda Lateral" }
    ],
    colors: [
      { key: "preto", name: "Preto Fosco", hex: "#141518", image: "assets/lynx-short-2em1.jpg" },
      { key: "verde", name: "Verde Escuro", hex: "#133822", image: "assets/lynx-short-2em1-green.jpg" },
      { key: "marinho", name: "Azul Marinho", hex: "#122444", image: "assets/lynx-short-2em1-navy.jpg" }
    ]
  },
  {
    id: 3,
    slug: "set-legging",
    name: "Conjunto Sculpt Top + Legging",
    category: "feminino",
    description: "Top racerback de alta sustentação combinado com legging de cintura alta e compressão zero transparência.",
    fullDescription:
      "O Conjunto Sculpt une o Top Racerback de forro duplo estruturado à Legging de cintura alta anatômica. Construído em malha de alta gramatura (310g/m²) com elasticidade 4-Way que modela a silhueta e garante 0% de transparência mesmo em agachamentos profundos.",
    price: 269.90,
    installments: "em até 3x de R$ 89,96 sem juros",
    sizes: ["PP", "P", "M", "G"],
    selectedSize: "P",
    selectedColor: "preto",
    specs: [
      { label: "Composição", value: "86% Poliamida · 14% Elastano Lycra" },
      { label: "Gramatura", value: "310g/m² · Zero Transparência" },
      { label: "Sustentação", value: "Alta Compressão · Cós Duplo" },
      { label: "Peças Inclusas", value: "Top Racerback + Legging Sculpt" }
    ],
    colors: [
      { key: "preto", name: "Preto Fosco", hex: "#141518", image: "assets/lynx-set-legging.jpg" },
      { key: "verde", name: "Verde Escuro", hex: "#133822", image: "assets/lynx-set-legging-green.jpg" },
      { key: "marinho", name: "Azul Marinho", hex: "#122444", image: "assets/lynx-set-legging-navy.jpg" }
    ]
  },
  {
    id: 4,
    slug: "set-short",
    name: "Conjunto Aero Top + Short",
    category: "feminino",
    description: "Top racerback combinado com short feminino de compressão anatômica e cós firme que não enrola.",
    fullDescription:
      "Projetado para máxima liberdade de movimento em dias quentes, corridas e treinos funcionais. O Conjunto Aero combina o Top Racerback ao Short feminino de compressão intermediária com barras firmes que permanecem no lugar sem subir durante o exercício.",
    price: 229.90,
    installments: "em até 3x de R$ 76,63 sem juros",
    sizes: ["PP", "P", "M", "G"],
    selectedSize: "M",
    selectedColor: "preto",
    specs: [
      { label: "Composição", value: "88% Poliamida · 12% Elastano" },
      { label: "Gramatura", value: "290g/m² · Toque Gelado" },
      { label: "Modelagem", value: "Cós Anatômico · Barra Firme" },
      { label: "Peças Inclusas", value: "Top Racerback + Short Aero" }
    ],
    colors: [
      { key: "preto", name: "Preto Fosco", hex: "#141518", image: "assets/lynx-set-short.jpg" },
      { key: "verde", name: "Verde Escuro", hex: "#133822", image: "assets/lynx-set-short-green.jpg" },
      { key: "marinho", name: "Azul Marinho", hex: "#122444", image: "assets/lynx-set-short-navy.jpg" }
    ]
  }
];

let cart = [];
try {
  const savedCart = localStorage.getItem("lynx-cart-v2");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
} catch (err) {
  cart = [];
}

let currentCategory = "todos";
let activeModalProductId = null;
let activeModalAngle = 0;

const productsGrid = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-tab");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const freeShippingTextEl = document.getElementById("free-shipping-text");
const freeShippingFillEl = document.getElementById("free-shipping-fill");

// Toast
const toastEl = document.getElementById("lynx-toast");
const toastMsgEl = document.getElementById("lynx-toast-msg");
let toastTimeout = null;

function showToast(message) {
  if (!toastEl || !toastMsgEl) return;
  toastMsgEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3200);
}

// Modal DOM Elements
const productModal = document.getElementById("product-modal");
const modalCloseBtn = document.getElementById("modal-close");
const modalStage = document.getElementById("modal-stage");
const modalImg = document.getElementById("modal-img");
const anglePrevBtn = document.getElementById("angle-prev");
const angleNextBtn = document.getElementById("angle-next");
const angleLabelEl = document.getElementById("angle-label");
const angleDotsEl = document.getElementById("angle-dots");
const modalCatEl = document.getElementById("modal-cat");
const modalTitleEl = document.getElementById("modal-title");
const modalPriceEl = document.getElementById("modal-price");
const modalInstallmentsEl = document.getElementById("modal-installments");
const modalDescEl = document.getElementById("modal-desc");
const modalSpecsEl = document.getElementById("modal-specs");
const modalColorsEl = document.getElementById("modal-colors");
const modalColorNameEl = document.getElementById("modal-color-name");
const modalSizesEl = document.getElementById("modal-sizes");
const modalSizeNameEl = document.getElementById("modal-size-name");
const modalAddBtn = document.getElementById("modal-add-btn");
const sizeGuideBtn = document.getElementById("size-guide-btn");
const sizeGuidePanel = document.getElementById("size-guide-panel");
const fitCalcBtn = document.getElementById("fit-calc-btn");
const fitCalcPanel = document.getElementById("fit-calc-panel");
const fitHeightInput = document.getElementById("fit-height");
const fitWeightInput = document.getElementById("fit-weight");
const fitCalcSubmit = document.getElementById("fit-calc-submit");
const fitCalcResult = document.getElementById("fit-calc-result");

// Coupon DOM Elements & Non-Cumulative Coupon Table (LYNX10 = 10%, hidden LYNX20 = 20%)
const VALID_COUPONS = {
  LYNX10: { code: "LYNX10", percent: 10 },
  LYNX20: { code: "LYNX20", percent: 20 }
};

const couponInputEl = document.getElementById("coupon-input");
const couponApplyBtnEl = document.getElementById("coupon-apply-btn");
const cartDiscountRowEl = document.getElementById("cart-discount-row");
const cartDiscountLabelEl = document.getElementById("cart-discount-label");
const cartDiscountValEl = document.getElementById("cart-discount-val");
const copyCouponBtnEl = document.getElementById("copy-coupon-btn");
const copyCouponLabelEl = document.getElementById("copy-coupon-label");

let appliedCoupon = "";

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function getAngleImageUrl(product, colorKey, angleIndex) {
  return `assets/angles/${product.slug}-${colorKey}-${angleIndex}.jpg`;
}

function preloadProductAngles(product, colorKey) {
  for (let i = 0; i < 8; i++) {
    const img = new Image();
    img.src = getAngleImageUrl(product, colorKey, i);
  }
}

function selectSize(productId, size) {
  const product = products.find(p => p.id === productId);
  if (product) {
    product.selectedSize = size;
    renderProducts(currentCategory);
    if (activeModalProductId === productId) {
      renderModalContent();
    }
  }
}

function selectColor(productId, colorKey) {
  const product = products.find(p => p.id === productId);
  if (product) {
    product.selectedColor = colorKey;
    renderProducts(currentCategory);
    if (activeModalProductId === productId) {
      preloadProductAngles(product, colorKey);
      renderModalContent();
    }
  }
}

function renderProducts(category = "todos") {
  currentCategory = category;
  const filtered = category === "todos"
    ? products
    : products.filter(p => p.category === category);

  productsGrid.innerHTML = filtered.map(product => {
    const activeColor = product.colors.find(c => c.key === product.selectedColor) || product.colors[0];

    return `
      <article class="product-card">
        <div
          class="product-media"
          onclick="openProductModal(${product.id})"
          role="button"
          tabindex="0"
          aria-label="Ampliar e ver detalhes em 360 graus de ${product.name}"
        >
          <img src="${activeColor.image}" alt="${product.name} — ${activeColor.name}" />
        </div>
        <div class="product-meta">
          <span class="product-cat">${product.category}</span>
          <span class="product-price">${formatBRL(product.price)}</span>
        </div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>

        <div class="product-colors">
          <div class="color-swatches" role="radiogroup" aria-label="Escolha a cor">
            ${product.colors.map(c => `
              <button
                type="button"
                class="color-swatch ${product.selectedColor === c.key ? 'active' : ''}"
                style="background-color: ${c.hex};"
                title="${c.name}"
                aria-label="${c.name}"
                onclick="selectColor(${product.id}, '${c.key}')"
              ></button>
            `).join("")}
          </div>
          <span class="color-label">${activeColor.name}</span>
        </div>

        <div class="product-controls">
          <div class="size-group">
            ${product.sizes.map(s => `
              <button
                type="button"
                class="size-btn ${product.selectedSize === s ? 'selected' : ''}"
                onclick="selectSize(${product.id}, '${s}')"
              >${s}</button>
            `).join("")}
          </div>
          <button type="button" class="add-bag-btn" onclick="addToCart(${product.id})">
            Adicionar +
          </button>
        </div>
      </article>
    `;
  }).join("");
}

// Modal 360° Functions
function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  activeModalProductId = productId;
  activeModalAngle = 0;
  if (sizeGuidePanel) {
    sizeGuidePanel.hidden = true;
  }
  if (fitCalcPanel) {
    fitCalcPanel.hidden = true;
  }
  if (fitCalcResult) {
    fitCalcResult.hidden = true;
  }
  preloadProductAngles(product, product.selectedColor);
  renderModalContent();

  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeModalProductId = null;
}

function setModalAngle(newAngleIndex) {
  const product = products.find(p => p.id === activeModalProductId);
  if (!product) return;

  activeModalAngle = (newAngleIndex + 8) % 8;
  updateModalViewerImage(product);
}

function updateModalViewerImage(product) {
  const activeColor = product.colors.find(c => c.key === product.selectedColor) || product.colors[0];
  const imgUrl = getAngleImageUrl(product, activeColor.key, activeModalAngle);

  modalImg.src = imgUrl;
  modalImg.alt = `${product.name} — ${activeColor.name} (${angleLabels[activeModalAngle]})`;
  angleLabelEl.textContent = angleLabels[activeModalAngle];

  angleDotsEl.innerHTML = angleLabels.map((lbl, idx) => `
    <button
      type="button"
      class="angle-dot ${idx === activeModalAngle ? 'active' : ''}"
      title="${lbl}"
      aria-label="Ver ângulo ${lbl}"
      onclick="setModalAngle(${idx})"
    ></button>
  `).join("");
}

function renderModalContent() {
  const product = products.find(p => p.id === activeModalProductId);
  if (!product) return;

  const activeColor = product.colors.find(c => c.key === product.selectedColor) || product.colors[0];

  updateModalViewerImage(product);

  modalCatEl.textContent = `${product.category} // VISÃO 360° (8 ÂNGULOS)`;
  modalTitleEl.textContent = product.name;
  modalPriceEl.textContent = formatBRL(product.price);
  modalInstallmentsEl.textContent = product.installments;
  modalDescEl.textContent = product.fullDescription;

  modalSpecsEl.innerHTML = product.specs.map(spec => `
    <div class="modal-spec-item">
      <span>${spec.label}</span>
      <strong>${spec.value}</strong>
    </div>
  `).join("");

  modalColorNameEl.textContent = activeColor.name;
  modalColorsEl.innerHTML = product.colors.map(c => `
    <button
      type="button"
      class="color-swatch ${product.selectedColor === c.key ? 'active' : ''}"
      style="background-color: ${c.hex};"
      title="${c.name}"
      aria-label="${c.name}"
      onclick="selectColor(${product.id}, '${c.key}')"
    ></button>
  `).join("");

  modalSizeNameEl.textContent = product.selectedSize;
  modalSizesEl.innerHTML = product.sizes.map(s => `
    <button
      type="button"
      class="size-btn ${product.selectedSize === s ? 'selected' : ''}"
      onclick="selectSize(${product.id}, '${s}')"
    >${s}</button>
  `).join("");
}

anglePrevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  setModalAngle(activeModalAngle - 1);
});

angleNextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  setModalAngle(activeModalAngle + 1);
});

// Drag-to-Rotate 360° (Mouse & Touch)
let isDraggingStage = false;
let dragStartX = 0;

if (modalStage) {
  modalStage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    isDraggingStage = true;
    dragStartX = e.clientX;
    modalStage.classList.add("dragging");
    modalStage.setPointerCapture(e.pointerId);
  });

  modalStage.addEventListener("pointermove", (e) => {
    if (!isDraggingStage) return;
    const deltaX = e.clientX - dragStartX;
    const stepThreshold = 28;
    if (Math.abs(deltaX) >= stepThreshold) {
      const steps = Math.trunc(deltaX / stepThreshold);
      setModalAngle(activeModalAngle + steps);
      dragStartX += steps * stepThreshold;
    }
  });

  const endStageDrag = () => {
    isDraggingStage = false;
    modalStage.classList.remove("dragging");
  };

  modalStage.addEventListener("pointerup", endStageDrag);
  modalStage.addEventListener("pointercancel", endStageDrag);
}

if (sizeGuideBtn && sizeGuidePanel) {
  sizeGuideBtn.addEventListener("click", () => {
    const willOpen = sizeGuidePanel.hidden;
    sizeGuidePanel.hidden = !willOpen;
    if (willOpen && fitCalcPanel) {
      fitCalcPanel.hidden = true;
    }
  });
}

if (fitCalcBtn && fitCalcPanel) {
  fitCalcBtn.addEventListener("click", () => {
    const willOpen = fitCalcPanel.hidden;
    fitCalcPanel.hidden = !willOpen;
    if (willOpen && sizeGuidePanel) {
      sizeGuidePanel.hidden = true;
    }
  });
}

if (fitCalcSubmit && fitHeightInput && fitWeightInput && fitCalcResult) {
  fitCalcSubmit.addEventListener("click", () => {
    const h = parseFloat(fitHeightInput.value);
    const w = parseFloat(fitWeightInput.value);
    if (!h || !w || h < 130 || h > 230 || w < 35 || w > 180) {
      showToast("Informe uma altura (cm) e peso (kg) válidos.");
      return;
    }

    const product = products.find(p => p.id === activeModalProductId) || products[0];
    // Índice combinado de estrutura corporal
    let rec = "M";
    if (w < 54 || (w < 58 && h < 163)) {
      rec = "PP";
    } else if (w < 67 || (w < 71 && h < 170)) {
      rec = "P";
    } else if (w < 81 || (w < 84 && h < 180)) {
      rec = "M";
    } else if (w < 94) {
      rec = "G";
    } else {
      rec = "GG";
    }

    // Garantir que o tamanho exista na grade do produto atual
    if (!product.sizes.includes(rec)) {
      if (rec === "PP" && product.sizes.includes("P")) rec = "P";
      else if (rec === "GG" && product.sizes.includes("G")) rec = "G";
      else rec = product.sizes[Math.floor(product.sizes.length / 2)];
    }

    selectSize(product.id, rec);
    fitCalcResult.hidden = false;
    fitCalcResult.innerHTML = `✓ Recomendamos o tamanho <strong>${rec}</strong> para você (${h} cm · ${w} kg) — selecionado automaticamente.`;
    if (typeof updateMemberFitSize === "function") {
      updateMemberFitSize(rec);
    }
    showToast(`Tamanho ${rec} recomendado e selecionado.`);
  });
}

modalCloseBtn.addEventListener("click", closeProductModal);

productModal.addEventListener("click", (e) => {
  if (e.target === productModal) {
    closeProductModal();
  }
});

modalAddBtn.addEventListener("click", () => {
  if (activeModalProductId) {
    const id = activeModalProductId;
    closeProductModal();
    addToCart(id);
  }
});

document.addEventListener("keydown", (e) => {
  if (!activeModalProductId) return;
  if (e.key === "Escape") {
    closeProductModal();
  } else if (e.key === "ArrowLeft") {
    setModalAngle(activeModalAngle - 1);
  } else if (e.key === "ArrowRight") {
    setModalAngle(activeModalAngle + 1);
  }
});

function saveCart() {
  try {
    localStorage.setItem("lynx-cart-v2", JSON.stringify(cart));
  } catch (err) {
    // ignore storage errors
  }
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const activeColor = product.colors.find(c => c.key === product.selectedColor) || product.colors[0];
  const itemKey = `${product.id}-${activeColor.key}-${product.selectedSize}`;

  const existing = cart.find(item => item.itemKey === itemKey);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      itemKey,
      id: product.id,
      name: product.name,
      price: product.price,
      size: product.selectedSize,
      colorKey: activeColor.key,
      colorName: activeColor.name,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  openCart();
  showToast(`${product.name} (${activeColor.name}) adicionado à sacola.`);
}

function changeCartQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((acc, item) => acc + (item.qty || 1), 0);
  cartCount.textContent = totalItems;

  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.qty || 1), 0);
  const couponObj = VALID_COUPONS[appliedCoupon] || null;
  const discount = couponObj ? subtotal * (couponObj.percent / 100) : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  cartTotalEl.textContent = formatBRL(finalTotal);

  if (couponApplyBtnEl) {
    couponApplyBtnEl.textContent = couponObj ? "Trocar Cupom" : "Aplicar";
  }

  if (cartDiscountRowEl && cartDiscountValEl) {
    if (couponObj && subtotal > 0) {
      cartDiscountRowEl.hidden = false;
      if (cartDiscountLabelEl) {
        cartDiscountLabelEl.textContent = `Cupom ${couponObj.code} (-${couponObj.percent}%)`;
      }
      cartDiscountValEl.textContent = `-${formatBRL(discount)}`;
    } else {
      cartDiscountRowEl.hidden = true;
    }
  }

  // Free shipping progress bar
  if (freeShippingTextEl && freeShippingFillEl) {
    const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    freeShippingFillEl.style.width = `${pct}%`;
    if (subtotal === 0) {
      freeShippingTextEl.innerHTML = `Adicione itens para ganhar <strong>Frete Grátis</strong> acima de ${formatBRL(FREE_SHIPPING_THRESHOLD)}`;
    } else if (subtotal < FREE_SHIPPING_THRESHOLD) {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      freeShippingTextEl.innerHTML = `Faltam <strong>${formatBRL(remaining)}</strong> para você ganhar <strong>Frete Grátis</strong>`;
    } else {
      freeShippingTextEl.innerHTML = `✓ Parabéns! Você desbloqueou <strong>Frete Grátis</strong> neste pedido.`;
    }
  }

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart">Sua sacola está vazia.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart.map((item, idx) => {
    const qty = item.qty || 1;
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>${item.colorName} · Tam. ${item.size} — ${formatBRL(item.price * qty)}</span>
        </div>
        <div class="cart-item-actions">
          <div class="qty-controls">
            <button type="button" class="qty-btn" onclick="changeCartQty(${idx}, -1)" aria-label="Diminuir quantidade">−</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn" onclick="changeCartQty(${idx}, 1)" aria-label="Aumentar quantidade">+</button>
          </div>
          <button type="button" class="remove-item" onclick="removeFromCart(${idx})">Remover</button>
        </div>
      </div>
    `;
  }).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

if (couponApplyBtnEl && couponInputEl) {
  couponApplyBtnEl.addEventListener("click", () => {
    const code = couponInputEl.value.trim().toUpperCase();

    // Se já há um cupom ativo e o usuário clicou em "Trocar Cupom":
    if (appliedCoupon) {
      // Se ele já digitou outro cupom válido diferente no campo, substitui diretamente (não cumulativo)
      if (code && code !== appliedCoupon && VALID_COUPONS[code]) {
        appliedCoupon = code;
        couponInputEl.value = code;
        updateCartUI();
        showToast(`Cupom trocado para ${code} (${VALID_COUPONS[code].percent}% OFF)!`);
        return;
      }
      // Caso contrário, limpa o cupom atual para permitir digitar o novo cupom
      appliedCoupon = "";
      couponInputEl.value = "";
      updateCartUI();
      couponInputEl.focus();
      showToast("Digite o novo cupom e clique em Aplicar.");
      return;
    }

    // Nenhum cupom ativo: aplicar o cupom digitado
    if (!code) {
      showToast("Digite um cupom antes de aplicar.");
      return;
    }

    const found = VALID_COUPONS[code];
    if (found) {
      appliedCoupon = found.code;
      couponInputEl.value = found.code;
      updateCartUI();
      showToast(`Cupom ${found.code} (${found.percent}% OFF) aplicado com sucesso!`);
    } else {
      showToast("Cupom inválido ou expirado.");
    }
  });
}

if (copyCouponBtnEl) {
  copyCouponBtnEl.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("LYNX10").catch(() => {});
    }
    if (copyCouponLabelEl) {
      copyCouponLabelEl.textContent = "Copiado!";
      setTimeout(() => {
        copyCouponLabelEl.textContent = "Copiar";
      }, 2200);
    }
    showToast("Cupom LYNX10 copiado! Cole na sacola para aplicar.");
  });
}

// Hotspots interativos na seção Engenharia
document.querySelectorAll(".hotspot").forEach((spot) => {
  spot.addEventListener("click", (e) => {
    e.stopPropagation();
    const isActive = spot.classList.contains("active");
    document.querySelectorAll(".hotspot").forEach((s) => s.classList.remove("active"));
    if (!isActive) {
      spot.classList.add("active");
    }
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".hotspot").forEach((s) => s.classList.remove("active"));
});

// FAQ Acordeão Minimalista
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const answer = item.querySelector(".faq-answer");
    const isOpen = item.classList.contains("open");

    item.classList.toggle("open", !isOpen);
    btn.setAttribute("aria-expanded", String(!isOpen));
    answer.hidden = isOpen;
  });
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Selecione pelo menos uma peça antes de finalizar.");
    return;
  }

  const totalItems = cart.reduce((acc, item) => acc + (item.qty || 1), 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.qty || 1), 0);
  const couponObj = VALID_COUPONS[appliedCoupon] || null;
  const discount = couponObj ? subtotal * (couponObj.percent / 100) : 0;
  const finalTotal = Math.max(0, subtotal - discount);
  const hasFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const orderCode = `#LX-${String(Date.now()).slice(-4)}`;

  const itemBlocks = cart.map((item, idx) => {
    const qty = item.qty || 1;
    const lineTotal = formatBRL(item.price * qty);
    return [
      `*${String(idx + 1).padStart(2, "0")}. ${item.name}*`,
      `   ▸ Cor: ${item.colorName}  |  Tam: *${item.size}*`,
      `   ▸ Qtd: ${qty} un.  —  *${lineTotal}*`
    ].join("\n");
  });

  const summaryLines = [
    `*LYNX — RESUMO DO PEDIDO ${orderCode}*`,
    `_Série 01 · Blackout Edition_`,
    `────────────────────────`,
    `Olá! Gostaria de finalizar meu pedido feito pelo site:`
  ];

  if (currentMember) {
    const formattedAddress = formatMemberAddress(currentMember);
    summaryLines.push(
      ``,
      `*DADOS DO CLIENTE (LYNX CLUB):*`,
      `• Nome: *${currentMember.name}*`,
      `• WhatsApp: ${currentMember.phone}`,
      `• CEP: *${currentMember.cep}*`,
      `• Endereço: ${formattedAddress}`
    );
  }

  summaryLines.push(
    ``,
    `*ITENS SELECIONADOS (${totalItems} ${totalItems === 1 ? "peça" : "peças"}):*`,
    itemBlocks.join("\n\n"),
    ``,
    `────────────────────────`,
    `*RESUMO FINANCEIRO:*`
  );

  if (couponObj && discount > 0) {
    summaryLines.push(`• Subtotal: ${formatBRL(subtotal)}`);
    summaryLines.push(`• Cupom Aplicado (*${couponObj.code}* -${couponObj.percent}%): -${formatBRL(discount)}`);
  }

  summaryLines.push(`• Frete: *${hasFreeShipping ? "GRÁTIS (Acima de R$ 299)" : currentMember ? `A calcular para CEP ${currentMember.cep}` : "A calcular (informar CEP)"}*`);
  summaryLines.push(`• *TOTAL DO PEDIDO: ${formatBRL(finalTotal)}*`);
  summaryLines.push(`────────────────────────`);
  summaryLines.push(`Aguardo as informações para envio e pagamento.`);

  const summaryMsg = summaryLines.join("\n");

  if (currentMember) {
    recordMemberOrder({
      code: orderCode,
      date: new Date().toLocaleDateString("pt-BR"),
      total: finalTotal,
      items: cart.map(item => ({ ...item }))
    });
  }

  showToast("Pedido gerado! Abrindo WhatsApp...");
  window.open(`https://wa.me/5551996968550?text=${encodeURIComponent(summaryMsg)}`, "_blank", "noopener,noreferrer");

  cart = [];
  saveCart();
  updateCartUI();
  closeCart();
});

document.getElementById("newsletter-form").addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("E-mail confirmado na Lista Privada LYNX.");
  e.target.reset();
});

// Destacar link ativo no menu ao rolar entre Coleção, Conceito, Engenharia, Feedbacks e FAQ
// Na Home (Hero), nenhum item de seção fica marcado como ativo.
const navLinks = document.querySelectorAll(".nav a");
const trackedSections = Array.from(document.querySelectorAll("#colecao, #conceito, #engenharia, #feedbacks, #faq"));

function updateActiveNavLink() {
  const headerEl = document.querySelector(".header");
  const headerHeight = headerEl ? headerEl.offsetHeight : 66;
  const triggerLine = window.scrollY + headerHeight + Math.min(window.innerHeight * 0.28, 220);

  let activeId = "";
  for (const sec of trackedSections) {
    if (triggerLine >= sec.offsetTop) {
      activeId = sec.getAttribute("id");
    }
  }

  if (trackedSections.length > 0 && triggerLine < trackedSections[0].offsetTop) {
    activeId = "";
  }

  navLinks.forEach((link) => {
    link.classList.toggle("active", Boolean(activeId) && link.getAttribute("href") === `#${activeId}`);
  });
}

window.addEventListener("scroll", updateActiveNavLink, { passive: true });
window.addEventListener("resize", updateActiveNavLink, { passive: true });
updateActiveNavLink();

// Scroll Reveal Micro-Animations
const revealTargets = document.querySelectorAll(".section-head, .concept-header, .pillar-card, .concept-feature-media, .engineering-visual, .engineering-content");
revealTargets.forEach(el => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach(el => revealObserver.observe(el));

// Feedbacks de Clientes (3 colunas, abre de 2 em 2 linhas com efeito Fade)
const feedbacksData = [
  {
    name: "Lucas",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    comment: "A Camiseta Raglan não retém suor mesmo nos treinos mais pesados. O corte no ombro veste perfeitamente."
  },
  {
    name: "Mariana",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&q=80",
    comment: "O Conjunto Sculpt de top e legging tem zero transparência real no agachamento e modela sem apertar demais."
  },
  {
    name: "Rafael",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
    comment: "Minimalismo no nível certo. Comprei a camiseta no Preto Fosco e no Verde Escuro, o tecido é gelado e muito leve."
  },
  {
    name: "Camila",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&q=80",
    comment: "O short do Conjunto Aero não sobe na coxa durante a corrida. Melhor roupa de treino que já comprei."
  },
  {
    name: "Gabriel",
    stars: 4,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    comment: "O Short 2 em 1 Stealth é perfeito para corrida e treino de perna, o bolso interno segura o celular sem balançar."
  },
  {
    name: "Beatriz",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
    comment: "O tom Azul Marinho pessoalmente é lindo e super elegante. O top dá muita segurança para treinar."
  },
  {
    name: "Thiago",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=160&q=80",
    comment: "A assinatura discreta na manga e a logo prateada no peito passam uma presença absurda na academia."
  },
  {
    name: "Fernanda",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=160&q=80",
    comment: "Cós alto que não enrola no abdômen e tecido super macio. Já quero o conjunto de legging em todas as cores."
  },
  {
    name: "Matheus",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80",
    comment: "Caimento atlético de verdade, valoriza os ombros e não fica larga na cintura. Qualidade acima da média."
  },
  {
    name: "Juliana",
    stars: 4,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    comment: "Uso o conjunto de short e top tanto para musculação quanto para o crossfit. Sustentação nota dez."
  },
  {
    name: "Rodrigo",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=160&q=80",
    comment: "Finalmente uma marca fitness sem estampas exageradas. Só corte preciso, conforto térmico e foco no treino."
  },
  {
    name: "Larissa",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=160&q=80",
    comment: "A compressão da legging LYNX ajuda muito na estabilidade das pernas no treino de inferiores."
  },
  {
    name: "Bruno",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    comment: "Tecido Dry-Tech seca muito rápido e não deixa cheiro. Vale cada centavo pelo conforto."
  },
  {
    name: "Amanda",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=160&q=80",
    comment: "O Conjunto Sculpt Verde Escuro virou meu uniforme favorito de treino. Caimento perfeito no corpo."
  },
  {
    name: "Felipe",
    stars: 4,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=160&q=80",
    comment: "Costuras planas que realmente não incomodam nem em treinos longos de corrida de rua."
  },
  {
    name: "Carolina",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=160&q=80",
    comment: "A entrega foi super rápida e a qualidade da malha surpreendeu. O toque fosco é muito sofisticado."
  },
  {
    name: "Diego",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80",
    comment: "Comprei uma camiseta e o short 2 em 1 para testar e na semana seguinte já garanti as outras cores."
  },
  {
    name: "Isabela",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=160&q=80",
    comment: "Forro duplo no top que traz segurança total e design nadador nas costas que deixa as escápulas livres."
  }
];

const FEEDBACK_COLS = 3;
let visibleFeedbackRows = 2;

const feedbacksGridEl = document.getElementById("feedbacks-grid");
const feedbackPeekWrapperEl = document.getElementById("feedback-peek-wrapper");
const feedbackPeekGridEl = document.getElementById("feedback-peek-grid");
const feedbackMoreBtnEl = document.getElementById("feedback-more-btn");

function renderStarsHTML(count) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= count) {
      html += `<span>★</span>`;
    } else {
      html += `<span class="star-empty">★</span>`;
    }
  }
  return html;
}

function createFeedbackCardHTML(item) {
  return `
    <article class="feedback-card">
      <div class="feedback-top">
        <div class="feedback-user">
          <img src="${item.avatar}" alt="Foto de ${item.name}" class="feedback-avatar" loading="lazy" />
          <strong class="feedback-name">${item.name}</strong>
        </div>
        <div class="feedback-stars" aria-label="${item.stars} de 5 estrelas">
          ${renderStarsHTML(item.stars)}
        </div>
      </div>
      <p class="feedback-quote">"${item.comment}"</p>
    </article>
  `;
}

function renderFeedbacks() {
  const visibleCount = visibleFeedbackRows * FEEDBACK_COLS;
  const visibleItems = feedbacksData.slice(0, visibleCount);
  const peekItems = feedbacksData.slice(visibleCount, visibleCount + FEEDBACK_COLS);

  feedbacksGridEl.innerHTML = visibleItems.map(createFeedbackCardHTML).join("");

  if (peekItems.length > 0) {
    feedbackPeekGridEl.innerHTML = peekItems.map(createFeedbackCardHTML).join("");
    feedbackPeekWrapperEl.classList.remove("hidden");
  } else {
    feedbackPeekGridEl.innerHTML = "";
    feedbackPeekWrapperEl.classList.add("hidden");
  }
}

feedbackMoreBtnEl.addEventListener("click", () => {
  visibleFeedbackRows += 2;
  renderFeedbacks();
});

renderFeedbacks();

// Controle de Tema (Claro / Escuro / Sistema)
const themeButtons = document.querySelectorAll(".theme-btn");
const systemDarkMatcher = window.matchMedia("(prefers-color-scheme: dark)");
let currentThemeMode = localStorage.getItem("lynx-theme-mode") || "system";

function applyThemeMode(mode) {
  currentThemeMode = mode;
  localStorage.setItem("lynx-theme-mode", mode);

  const resolvedTheme =
    mode === "system"
      ? (systemDarkMatcher.matches ? "dark" : "light")
      : mode;

  document.documentElement.setAttribute("data-theme", resolvedTheme);

  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeMode === mode);
  });
}

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyThemeMode(btn.dataset.themeMode);
  });
});

systemDarkMatcher.addEventListener("change", () => {
  if (currentThemeMode === "system") {
    applyThemeMode("system");
  }
});

// ==========================================================================
// Área do Membro / Login & Cadastro (LYNX Club)
// ==========================================================================
const USERS_STORAGE_KEY = "lynx-club-users-v1";
const SESSION_STORAGE_KEY = "lynx-club-session-v1";

const openAccountBtn = document.getElementById("open-account");
const closeAccountBtn = document.getElementById("close-account");
const accountDrawer = document.getElementById("account-drawer");
const accountOverlay = document.getElementById("account-overlay");
const accountBtnLabel = document.getElementById("account-btn-label");
const accountDrawerTitle = document.getElementById("account-drawer-title");

const authGuestView = document.getElementById("auth-guest-view");
const authMemberView = document.getElementById("auth-member-view");
const authTabs = document.querySelectorAll(".auth-tab");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const profileEditForm = document.getElementById("profile-edit-form");
const memberLogoutBtn = document.getElementById("member-logout-btn");

const memberAvatarEl = document.getElementById("member-avatar");
const memberGreetingEl = document.getElementById("member-greeting");
const memberEmailDisplayEl = document.getElementById("member-email-display");
const memberFitBadgeEl = document.getElementById("member-fit-badge");
const memberOrdersCountEl = document.getElementById("member-orders-count");
const memberOrdersListEl = document.getElementById("member-orders-list");

const profPhoneEl = document.getElementById("prof-phone");
const profCepEl = document.getElementById("prof-cep");
const profStreetEl = document.getElementById("prof-street");
const profNumberEl = document.getElementById("prof-number");
const profCompEl = document.getElementById("prof-comp");
const profDistrictEl = document.getElementById("prof-district");
const profCityEl = document.getElementById("prof-city");
const profSizeEl = document.getElementById("prof-size");
const profileActionBtn = document.getElementById("profile-action-btn");

const profileInputs = [
  profPhoneEl,
  profCepEl,
  profStreetEl,
  profNumberEl,
  profCompEl,
  profDistrictEl,
  profCityEl,
  profSizeEl
];

let isProfileEditing = false;

function setProfileEditingState(editing) {
  isProfileEditing = editing;
  profileInputs.forEach((el) => {
    if (el) el.disabled = !editing;
  });
  if (profileActionBtn) {
    profileActionBtn.textContent = editing ? "Salvar Dados de Entrega" : "Editar Dados";
    profileActionBtn.classList.toggle("editing", editing);
  }
  if (editing && profPhoneEl) {
    profPhoneEl.focus();
  }
}

function formatMemberAddress(member) {
  if (!member) return "";
  if (member.street) {
    const numPart = member.number ? `, ${member.number}` : "";
    const compPart = member.complement ? ` (${member.complement})` : "";
    const distPart = member.district ? ` — ${member.district}` : "";
    const cityPart = member.city ? `, ${member.city}` : "";
    return `${member.street}${numPart}${compPart}${distPart}${cityPart}`;
  }
  return member.address || "";
}

let currentMember = null;

function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
}

function saveStoredUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (err) {
    // ignore storage errors
  }
}

function loadActiveMemberSession() {
  try {
    const email = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!email) return null;
    const users = getStoredUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  } catch (err) {
    return null;
  }
}

function setActiveMemberSession(member) {
  currentMember = member;
  try {
    if (member) {
      localStorage.setItem(SESSION_STORAGE_KEY, member.email);
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  } catch (err) {
    // ignore
  }
  applyMemberPreferredSize();
  updateAccountUI();
}

function applyMemberPreferredSize() {
  if (!currentMember || !currentMember.preferredSize) return;
  const pref = currentMember.preferredSize;
  products.forEach(p => {
    if (p.sizes.includes(pref)) {
      p.selectedSize = pref;
    }
  });
  renderProducts(currentCategory);
}

function updateMemberFitSize(newSize) {
  if (!currentMember) return;
  currentMember.preferredSize = newSize;
  const users = getStoredUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === currentMember.email.toLowerCase());
  if (idx !== -1) {
    users[idx].preferredSize = newSize;
    saveStoredUsers(users);
  }
  updateAccountUI();
}

function getInitials(name) {
  const parts = String(name || "LX").trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getFirstName(name) {
  return String(name || "Membro").trim().split(/\s+/)[0];
}

function recordMemberOrder(orderData) {
  if (!currentMember) return;
  if (!Array.isArray(currentMember.orders)) {
    currentMember.orders = [];
  }
  currentMember.orders.unshift(orderData);
  const users = getStoredUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === currentMember.email.toLowerCase());
  if (idx !== -1) {
    users[idx].orders = currentMember.orders;
    saveStoredUsers(users);
  }
  updateAccountUI();
}

function reorderFromHistory(orderIndex) {
  if (!currentMember || !currentMember.orders || !currentMember.orders[orderIndex]) return;
  const pastOrder = currentMember.orders[orderIndex];
  pastOrder.items.forEach(pastItem => {
    const existing = cart.find(c => c.itemKey === pastItem.itemKey);
    if (existing) {
      existing.qty += pastItem.qty || 1;
    } else {
      cart.push({ ...pastItem });
    }
  });
  saveCart();
  updateCartUI();
  closeAccount();
  openCart();
  showToast(`Itens do pedido ${pastOrder.code} adicionados à sacola!`);
}

function updateAccountUI() {
  if (!openAccountBtn || !accountBtnLabel) return;

  if (!currentMember) {
    openAccountBtn.classList.remove("logged-in");
    accountBtnLabel.textContent = "ENTRAR";
    if (accountDrawerTitle) accountDrawerTitle.textContent = "ACESSO DO MEMBRO";
    if (authGuestView) authGuestView.hidden = false;
    if (authMemberView) authMemberView.hidden = true;
    return;
  }

  const firstName = getFirstName(currentMember.name);
  openAccountBtn.classList.add("logged-in");
  accountBtnLabel.textContent = firstName.toUpperCase();
  if (accountDrawerTitle) accountDrawerTitle.textContent = "MINHA CONTA";
  if (authGuestView) authGuestView.hidden = true;
  if (authMemberView) authMemberView.hidden = false;

  if (memberAvatarEl) memberAvatarEl.textContent = getInitials(currentMember.name);
  if (memberGreetingEl) memberGreetingEl.textContent = `Olá, ${firstName}`;
  if (memberEmailDisplayEl) memberEmailDisplayEl.textContent = currentMember.email;
  if (memberFitBadgeEl) memberFitBadgeEl.textContent = `Tam. Ideal: ${currentMember.preferredSize || "M"}`;

  if (profPhoneEl) profPhoneEl.value = currentMember.phone || "";
  if (profCepEl) profCepEl.value = currentMember.cep || "";
  if (profStreetEl) profStreetEl.value = currentMember.street || currentMember.address || "";
  if (profNumberEl) profNumberEl.value = currentMember.number || "";
  if (profCompEl) profCompEl.value = currentMember.complement || "";
  if (profDistrictEl) profDistrictEl.value = currentMember.district || "";
  if (profCityEl) profCityEl.value = currentMember.city || "";
  if (profSizeEl) profSizeEl.value = currentMember.preferredSize || "M";
  setProfileEditingState(false);

  const orders = Array.isArray(currentMember.orders) ? currentMember.orders : [];
  if (memberOrdersCountEl) {
    memberOrdersCountEl.textContent = `${orders.length} ${orders.length === 1 ? "pedido" : "pedidos"}`;
  }

  if (memberOrdersListEl) {
    if (orders.length === 0) {
      memberOrdersListEl.innerHTML = `<p class="empty-orders">Você ainda não realizou pedidos com esta conta.</p>`;
    } else {
      memberOrdersListEl.innerHTML = orders.map((ord, idx) => {
        const itemsText = ord.items.map(i => `${i.qty || 1}x ${i.name} (${i.colorName} · ${i.size})`).join("<br>");
        return `
          <div class="member-order-card">
            <div class="member-order-top">
              <strong>PEDIDO ${ord.code}</strong>
              <span>${ord.date}</span>
            </div>
            <div class="member-order-items">${itemsText}</div>
            <div class="member-order-bottom">
              <strong>${formatBRL(ord.total)}</strong>
              <button type="button" class="reorder-btn" onclick="reorderFromHistory(${idx})">Refazer Pedido</button>
            </div>
          </div>
        `;
      }).join("");
    }
  }
}

function openAccount() {
  if (!accountDrawer || !accountOverlay) return;
  closeCart();
  accountDrawer.classList.add("open");
  accountOverlay.classList.add("open");
}

function closeAccount() {
  if (!accountDrawer || !accountOverlay) return;
  accountDrawer.classList.remove("open");
  accountOverlay.classList.remove("open");
}

if (openAccountBtn) openAccountBtn.addEventListener("click", openAccount);
if (closeAccountBtn) closeAccountBtn.addEventListener("click", closeAccount);
if (accountOverlay) accountOverlay.addEventListener("click", closeAccount);

authTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.authTab;
    authTabs.forEach(t => t.classList.toggle("active", t === tab));
    if (loginForm && registerForm) {
      loginForm.hidden = target !== "login";
      registerForm.hidden = target !== "register";
    }
  });
});

if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const phone = document.getElementById("reg-phone").value.trim();
    const cep = document.getElementById("reg-cep").value.trim();
    const street = document.getElementById("reg-street").value.trim();
    const number = document.getElementById("reg-number").value.trim();
    const complement = document.getElementById("reg-comp").value.trim();
    const district = document.getElementById("reg-district").value.trim();
    const city = document.getElementById("reg-city").value.trim();
    const preferredSize = document.getElementById("reg-size").value;
    const password = document.getElementById("reg-password").value;

    const users = getStoredUsers();
    if (users.some(u => u.email.toLowerCase() === email)) {
      showToast("Este e-mail já possui cadastro. Faça login.");
      return;
    }

    const newUser = {
      name,
      email,
      phone,
      cep,
      street,
      number,
      complement,
      district,
      city,
      preferredSize,
      password,
      orders: []
    };

    users.push(newUser);
    saveStoredUsers(users);
    setActiveMemberSession(newUser);

    // Ativa automaticamente o cupom de boas-vindas LYNX10 caso nenhum cupom maior esteja ativo
    if (!appliedCoupon) {
      appliedCoupon = "LYNX10";
      if (couponInputEl) couponInputEl.value = "LYNX10";
      updateCartUI();
    }

    registerForm.reset();
    showToast(`Bem-vindo ao LYNX Club, ${getFirstName(name)}! Cupom LYNX10 (10% OFF) ativado.`);
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    const users = getStoredUsers();
    const found = users.find(u => u.email.toLowerCase() === email && u.password === password);

    if (!found) {
      showToast("E-mail ou senha incorretos.");
      return;
    }

    setActiveMemberSession(found);
    loginForm.reset();
    showToast(`Bem-vindo de volta, ${getFirstName(found.name)}!`);
  });
}

if (profileActionBtn && profileEditForm) {
  profileActionBtn.addEventListener("click", () => {
    if (!currentMember) return;

    // Se estava bloqueado, desbloqueia os campos para edição
    if (!isProfileEditing) {
      setProfileEditingState(true);
      return;
    }

    // Se já estava em modo de edição, valida e salva os dados
    if (!profileEditForm.reportValidity()) {
      return;
    }

    currentMember.phone = profPhoneEl.value.trim();
    currentMember.cep = profCepEl.value.trim();
    currentMember.street = profStreetEl.value.trim();
    currentMember.number = profNumberEl.value.trim();
    currentMember.complement = profCompEl.value.trim();
    currentMember.district = profDistrictEl.value.trim();
    currentMember.city = profCityEl.value.trim();
    currentMember.preferredSize = profSizeEl.value;

    const users = getStoredUsers();
    const idx = users.findIndex(u => u.email.toLowerCase() === currentMember.email.toLowerCase());
    if (idx !== -1) {
      users[idx] = { ...currentMember };
      saveStoredUsers(users);
    }

    applyMemberPreferredSize();
    updateAccountUI();
    showToast("Dados de entrega salvos com sucesso!");
  });

  profileEditForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isProfileEditing) {
      profileActionBtn.click();
    }
  });
}

if (memberLogoutBtn) {
  memberLogoutBtn.addEventListener("click", () => {
    setActiveMemberSession(null);
    showToast("Você saiu da sua conta LYNX Club.");
  });
}

// Formatação rápida de CEP (00000-000) + Autopreenchimento ViaCEP no cadastro e perfil
function bindCepAutoFill(cepInput, fields) {
  if (!cepInput) return;
  cepInput.addEventListener("input", async (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 8);
    e.target.value = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;

    if (digits.length === 8) {
      try {
        const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
        const data = await res.json();
        if (!data.erro) {
          if (fields.street && data.logradouro) fields.street.value = data.logradouro;
          if (fields.district && data.bairro) fields.district.value = data.bairro;
          if (fields.city && data.localidade) {
            fields.city.value = data.uf ? `${data.localidade} - ${data.uf}` : data.localidade;
          }
          if (fields.number && !fields.number.value) {
            fields.number.focus();
          }
        }
      } catch (err) {
        // fallback manual caso offline
      }
    }
  });
}

bindCepAutoFill(document.getElementById("reg-cep"), {
  street: document.getElementById("reg-street"),
  number: document.getElementById("reg-number"),
  district: document.getElementById("reg-district"),
  city: document.getElementById("reg-city")
});

bindCepAutoFill(profCepEl, {
  street: profStreetEl,
  number: profNumberEl,
  district: profDistrictEl,
  city: profCityEl
});

// Animação de Transição da Logo LYNX -> Lince Animado ao clicar (1.85s)
const brandLogoLink = document.getElementById("brand-logo-link");
let brandAnimTimeout = null;

if (brandLogoLink) {
  brandLogoLink.addEventListener("click", (e) => {
    e.preventDefault();
    brandLogoLink.classList.remove("is-animating");
    void brandLogoLink.offsetWidth;
    brandLogoLink.classList.add("is-animating");

    clearTimeout(brandAnimTimeout);
    brandAnimTimeout = setTimeout(() => {
      brandLogoLink.classList.remove("is-animating");
    }, 1850);

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

applyThemeMode(currentThemeMode);
currentMember = loadActiveMemberSession();
renderProducts();
applyMemberPreferredSize();
updateAccountUI();
updateCartUI();
