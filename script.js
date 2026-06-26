const products = [
    { id: 1, title: "Combo Skol, Brahma, Heineken e mais", vol: "Pack Misto", price: 59.90, category: "cervejas", image: "Brahma + Amstel + Skol + Itaipava + Antarctica + Heineken Lata.png?v=2" },
    { id: 2, title: "Combo Brahma Chopp + Beats Senses", vol: "Pack Cerveja e Beats", price: 34.90, category: "cervejas", image: "Brahma Chopp + Beats Senses.png?v=2" },
    { id: 3, title: "Combo Budweiser + Stella Artois", vol: "Garrafas Premium", price: 45.90, category: "cervejas", image: "Budweiser + Stella Artois Garrafa.png?v=2" },
    { id: 4, title: "Combo Casillero + Chandon", vol: "Vinho e Espumante", price: 189.90, category: "vinhos", image: "Casillero del Diablo + Chandon + S.Pellegrino.png?v=2" },
    { id: 5, title: "Combo Premium Fiesta", vol: "Vinhos e Cervejas", price: 299.90, category: "vinhos", image: "Catena + Chandon + Peroni + Heineken + S.Pellegrino + Acqua Panna.png?v=2" },
    { id: 6, title: "Combo Ballantine's + Coca-Cola", vol: "Kit Whisky", price: 119.90, category: "destilados", image: "Coca-Cola 2L + Ballantine's Whisky.png?v=2" },
    { id: 7, title: "Coca-Cola Original", vol: "2 Litros", price: 9.99, category: "sem_alcool", image: "Coca-Cola 2L.png?v=2" },
    { id: 8, title: "Coca-Cola Zero", vol: "2 Litros", price: 9.99, category: "sem_alcool", image: "Coca-Cola Zero 2L.png?v=2" },
    { id: 9, title: "Combo Corona Extra + S.Pellegrino", vol: "Kit Refrescante", price: 42.90, category: "cervejas", image: "Corona Extra + S.Pellegrino.png?v=2" },
    { id: 10, title: "Fanta Laranja", vol: "2 Litros", price: 8.49, category: "sem_alcool", image: "Fanta Laranja 2L.png?v=2" },
    { id: 11, title: "Saco de Gelo", vol: "5kg", price: 14.90, category: "sem_alcool", image: "Gelo 5kg.png?v=2" },
    { id: 12, title: "Combo Gin + Tônica", vol: "Kit Gin", price: 129.90, category: "destilados", image: "Gin + Tônica.png?v=2" },
    { id: 13, title: "Combo Sem Álcool Premium", vol: "Kit Zero Álcool", price: 54.90, category: "sem_alcool", image: "Heineken 0.0 + Coca-Cola + Sprite + Fanta + Água Villavicencio.png?v=2" },
    { id: 14, title: "Combo Heineken + Coca-Cola", vol: "Kit Cerveja e Refri", price: 55.90, category: "cervejas", image: "Heineken Garrafa + Coca-Cola 2L.png?v=2" },
    { id: 15, title: "Combo Resenha", vol: "Mix Cervejas e Refri", price: 68.90, category: "cervejas", image: "Heineken Lata + Budweiser Lata + Coca-Cola + Sprite.png?v=2" },
    { id: 16, title: "Combo Jack Daniel's + Coca-Cola", vol: "Kit Jack & Coke", price: 179.90, category: "destilados", image: "Jack Daniel's + Coca-Cola 2L.png?v=2" },
    { id: 17, title: "Mix Variedade", vol: "Mega Kit", price: 99.90, category: "cervejas", image: "Mix Variedade - Coca-Cola + Sprite + Fanta + Stoney + Cervejas.png?v=2" },
    { id: 18, title: "Mix de Cervejas e Refrigerantes", vol: "Kit Festa", price: 89.90, category: "cervejas", image: "Mix de Cervejas e Refrigerantes.png?v=2" },
    { id: 19, title: "Monster Energy", vol: "473ml", price: 11.99, category: "sem_alcool", image: "Monster Energy Lata.png?v=2" },
    { id: 20, title: "Combo Balada Absolut", vol: "Kit Vodka e Energético", price: 159.90, category: "destilados", image: "Red Bull + Absolut Vodka + Beats.png?v=2" },
    { id: 21, title: "Red Bull Energy Drink", vol: "250ml", price: 8.99, category: "sem_alcool", image: "Red Bull Lata.png?v=2" },
    { id: 22, title: "Combo Smirnoff + Red Bull", vol: "Kit Vodka Clássico", price: 99.90, category: "destilados", image: "Smirnoff Vodka + Red Bull.png?v=2" },
    { id: 23, title: "Vodka Smirnoff", vol: "998ml", price: 49.90, category: "destilados", image: "Smirnoff Vodka Garrafa.png?v=2" },
    { id: 24, title: "Sprite Original", vol: "2 Litros", price: 8.49, category: "sem_alcool", image: "Sprite 2L.png?v=2" },
    { id: 25, title: "Seleção Vinhos Franceses", vol: "Vinhos Especiais", price: 249.90, category: "vinhos", image: "Vinhos Franceses + Crémant de France.png?v=2" },
    { id: 26, title: "Seleção Espumantes Zonin", vol: "Kit Espumantes", price: 199.90, category: "vinhos", image: "Zonin Prosecco + Chandon + Wycliff.png?v=2" },
    { id: 27, title: "Água Mineral Pure Spring", vol: "500ml", price: 2.99, category: "sem_alcool", image: "Água Mineral Pure Spring.png?v=2" },
    { id: 28, title: "Água com Gás Crystal Springs", vol: "500ml", price: 3.49, category: "sem_alcool", image: "Água com Gás Crystal Springs.png?v=2" }
];

let cart = [];
let userAddress = null;

const formatPrice = (price) => `R$ ${price.toFixed(2).replace('.', ',')}`;

// DOM Elements
const productGrid = document.getElementById('productGrid');
const categoryBtns = document.querySelectorAll('.category-btn');
const toast = document.getElementById('toast');

function renderProducts(category = 'todas', searchQuery = '') {
    productGrid.innerHTML = '';
    const filteredProducts = products.filter(product => {
        const matchCategory = category === 'todas' || product.category === category;
        const matchSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">Nenhum produto encontrado.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
            <h3 class="product-title">${product.title}</h3>
            <span class="product-vol">${product.vol}</span>
            <div class="product-price">${formatPrice(product.price)}</div>
            <button class="btn-add" onclick="addToCart(${product.id})">Adicionar</button>
        `;
        productGrid.appendChild(card);
    });
}

// Cart Logic
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if(!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    showToast(`${product.title} adicionado!`);
}

window.updateCartQty = function(productId, change) {
    const item = cart.find(item => item.id === productId);
    if(item) {
        item.qty += change;
        if(item.qty <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
    }
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    const bottomBar = document.getElementById('bottomCartBar');
    const badge = document.getElementById('cartBadge');
    
    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    if (totalItems > 0) {
        bottomBar.classList.add('visible');
        document.getElementById('cart-item-count').textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`;
        document.getElementById('cart-total-price').textContent = formatPrice(totalPrice);
    } else {
        bottomBar.classList.remove('visible');
        if(document.getElementById('cartModal').classList.contains('active')) {
            closeCartModal(); 
        }
    }

    renderCartModalItems(totalPrice);
}

function renderCartModalItems(totalPrice) {
    const cartList = document.getElementById('cartItemsList');
    cartList.innerHTML = '';
    
    if(cart.length === 0) {
        cartList.innerHTML = '<p style="color:var(--text-secondary); text-align:center;">Sua sacola está vazia.</p>';
    } else {
        cart.forEach(item => {
            cartList.innerHTML += `
                <div class="cart-item">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
                    </div>
                    <div class="cart-item-actions">
                        <button class="btn-qty" onclick="updateCartQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="btn-qty" onclick="updateCartQty(${item.id}, 1)">+</button>
                    </div>
                </div>
            `;
        });
    }
    
    document.getElementById('modal-total-price').textContent = formatPrice(totalPrice);
}

// Modals Logic
window.openAddressModal = () => document.getElementById('addressModal').classList.add('active');
window.closeAddressModal = () => document.getElementById('addressModal').classList.remove('active');

window.openCartModal = () => {
    updateCartUI(); 
    document.getElementById('cartModal').classList.add('active');
};
window.closeCartModal = () => document.getElementById('cartModal').classList.remove('active');

// Onboarding Logic
let wantsWhatsApp = false;

window.consultCep = async () => {
    const cepInput = document.getElementById('inputCep').value.replace(/\D/g, '');
    const errorEl = document.getElementById('cepError');
    const btn = document.getElementById('btnConsultCep');
    
    if(cepInput.length !== 8) {
        errorEl.style.display = 'block';
        return;
    }
    
    btn.textContent = 'Buscando...';
    btn.disabled = true;
    errorEl.style.display = 'none';

    try {
        const response = await fetch(`https://brasilapi.com.br/api/cep/v2/${cepInput}`);
        if(!response.ok) throw new Error('CEP não encontrado');
        
        const data = await response.json();
        
        document.getElementById('cityNameDisplay').textContent = `${data.city} - ${data.state}`;
        
        const streetInput = document.getElementById('inputStreet');
        const neighborhoodInput = document.getElementById('inputNeighborhood');
        
        streetInput.value = data.street || '';
        neighborhoodInput.value = data.neighborhood || '';
        
        // Disable only if API provided the data
        streetInput.disabled = !!data.street;
        neighborhoodInput.disabled = !!data.neighborhood;
        
        // Pass to Address Gate
        document.getElementById('cepGate').classList.remove('active');
        document.getElementById('addressGate').classList.add('active');
        
        // Temporarily store
        userAddress = { cep: data.cep, city: data.city, state: data.state };
        
    } catch(err) {
        errorEl.style.display = 'block';
    } finally {
        btn.textContent = 'Consultar CEP';
        btn.disabled = false;
    }
}

window.confirmAddress = () => {
    const street = document.getElementById('inputStreet').value;
    const num = document.getElementById('inputNumber').value;
    
    if(street && num) {
        userAddress.street = street;
        userAddress.num = num;
        
        document.getElementById('addressGate').classList.remove('active');
        document.getElementById('whatsappGate').classList.add('active');
    } else {
        alert("Por favor, preencha o Número/Complemento.");
    }
}

let userWhatsApp = null;

window.promptWhatsappNumber = () => {
    document.getElementById('whatsappQuestionStep').style.display = 'none';
    document.getElementById('whatsappInputStep').style.display = 'block';
}

window.confirmWhatsappNumber = () => {
    const input = document.getElementById('inputWhatsapp').value.replace(/\D/g, '');
    if(input.length < 10) {
        alert("Por favor, insira um número válido com DDD.");
        return;
    }
    userWhatsApp = input;
    finishOnboarding(true);
}

window.finishOnboarding = (wantsWpp) => {
    wantsWhatsApp = wantsWpp;
    localStorage.setItem('onboardingComplete', 'true');
    document.getElementById('whatsappGate').classList.remove('active');
    if (userAddress) {
        document.getElementById('nav-address-text').innerHTML = `Receber agora em <strong>${userAddress.street}, ${userAddress.num}</strong>`;
    }
    
    // Abre a promoção logo após o onboarding com 20 segundos de delay
    setTimeout(() => {
        openPromoGate();
    }, 20000);
}

// Promo Logic
let promoTimerInterval = null;

window.openPromoGate = () => {
    // Pega os 10 produtos mais caros para compor a vitrine de upsell
    const promoItems = products.slice().sort((a, b) => b.price - a.price).slice(0, 10);
    
    const container = document.getElementById('promoProductContainer');
    container.innerHTML = '';
    
    promoItems.forEach(item => {
        const originalPrice = item.price;
        const promoPrice = originalPrice * 0.40;
        
        container.innerHTML += `
            <div class="promo-item">
                <img src="${item.image}" alt="${item.title}" class="promo-img">
                <div style="flex-grow: 1; display: flex; flex-direction: column; justify-content: flex-end;">
                    <h3>${item.title}</h3>
                    <div style="margin-bottom: 8px;">
                        <span class="price-original">de ${formatPrice(originalPrice)}</span><br>
                        <span class="price-promo" style="color: #111;">por ${formatPrice(promoPrice)}</span>
                    </div>
                    <p style="color: #007bff; font-size: 0.9rem; margin-bottom: 10px; cursor: pointer; text-decoration: underline;" onclick="openProductDetail(${item.id})">👀 Ver por que este é o favorito!</p>
                    <button class="btn-add-promo" onclick="addPromoToCart(${item.id})">Adicionar à Sacola</button>
                </div>
            </div>
        `;
    });
    
    document.getElementById('promoGate').classList.add('active');
    
    // Start 15-minute countdown timer
    let timeLeft = 15 * 60; // 15 minutes in seconds
    const timerDisplay = document.getElementById('promoTimer');
    
    if (promoTimerInterval) clearInterval(promoTimerInterval);
    promoTimerInterval = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            clearInterval(promoTimerInterval);
            timerDisplay.textContent = "00:00";
            closePromoGate(); // Optional: close when time runs out
        } else {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }
    }, 1000);
};

window.closePromoGate = () => {
    document.getElementById('promoGate').classList.remove('active');
    // Se estava finalizando compra, reabre o carrinho
    if(cart.length > 0 && !document.getElementById('cartModal').classList.contains('active')) {
        openCartModal();
    }
};

window.addPromoToCart = (id) => {
    const originalProduct = products.find(p => p.id === id);
    if (originalProduct) {
        const promoItem = { ...originalProduct, price: originalProduct.price * 0.40 };
        const existing = cart.find(i => i.id === promoItem.id && i.isPromo);
        if(existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...promoItem, qty: 1, isPromo: true });
        }
        updateCartUI();
        showToast("Oferta adicionada!");
        closeProductDetail(); // Fecha detalhes se estiver aberto
    }
};

window.openProductDetail = (id) => {
    const originalProduct = products.find(p => p.id === id);
    if (originalProduct) {
        const promoPrice = originalProduct.price * 0.40;
        const content = document.getElementById('productDetailContent');
        content.innerHTML = `
            <div style="text-align: center; margin-bottom: 1rem; margin-top: 1rem;">
                <img src="${originalProduct.image}" style="height: 180px; object-fit: contain;">
            </div>
            <h2 style="font-size: 1.5rem; margin-bottom: 0.5rem; color: #111;">${originalProduct.title}</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1rem;">${originalProduct.vol}</p>
            <div style="background: #FFF9F9; border: 1px dashed var(--ze-yellow); padding: 15px; border-radius: 8px; margin-bottom: 1.5rem;">
                <h4 style="color: #111; margin-bottom: 5px;">🔥 Qualidade Premium Garantida</h4>
                <p style="color: #444; font-size: 0.95rem; line-height: 1.5;">Este é um dos nossos combos mais bem avaliados pelos clientes! Bebida entregue trincando de gelada, perfeita para celebrar momentos inesquecíveis ou simplesmente relaxar. Por ser sua primeira vez, você leva tudo isso com um desconto exclusivo que nunca mais vai se repetir.</p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <div>
                    <span style="text-decoration: line-through; color: #999; font-size: 1rem;">De ${formatPrice(originalProduct.price)}</span>
                    <br>
                    <span style="color: #111; font-size: 1.8rem; font-weight: 900;">Por ${formatPrice(promoPrice)}</span>
                </div>
                <div style="background: var(--ze-yellow); padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 0.85rem;">
                    60% OFF
                </div>
            </div>
            <button class="btn-primary" style="width: 100%; background: var(--ze-yellow); color: #111; font-size: 1.1rem; padding: 12px; border-radius: 8px;" onclick="addPromoToCart(${id})">Pegar esta oferta agora!</button>
        `;
        document.getElementById('productDetailGate').classList.add('active');
    }
};

window.closeProductDetail = () => {
    document.getElementById('productDetailGate').classList.remove('active');
};
// Checkout & Payment Integration
window.openCheckout = () => {
    if (cart.length === 0) {
        alert("Sua sacola está vazia!");
        return;
    }
    
    // Calcula o total do carrinho
    let total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    document.getElementById('checkoutTotal').innerText = formatPrice(total);
    
    closeCartModal();
    
    // Reseta telas de checkout
    document.getElementById('checkoutSelection').style.display = 'block';
    document.getElementById('checkoutPix').style.display = 'none';
    document.getElementById('checkoutCredit').style.display = 'none';
    
    document.getElementById('checkoutGate').classList.add('active');
};

window.closeCheckout = () => {
    document.getElementById('checkoutGate').classList.remove('active');
};

window.backToCheckout = () => {
    document.getElementById('checkoutSelection').style.display = 'block';
    document.getElementById('checkoutPix').style.display = 'none';
    document.getElementById('checkoutCredit').style.display = 'none';
};

window.selectPayment = (type) => {
    document.getElementById('checkoutSelection').style.display = 'none';
    
    if (type === 'pix') {
        document.getElementById('checkoutPix').style.display = 'block';
        document.getElementById('pixLoading').style.display = 'block';
        document.getElementById('pixData').style.display = 'none';
        
        generatePixCheckout();
    } else if (type === 'credit') {
        document.getElementById('checkoutCredit').style.display = 'block';
    }
};

window.generatePixCheckout = async () => {
    // Aqui faz a requisição ao Supabase Edge Function que se conecta na Fortpay
    try {
        const response = await fetch('https://osnafmnnkwhmvkpbxigf.supabase.co/functions/v1/sigilopay-checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                cart: cart, 
                userAddress: userAddress, 
                userWhatsApp: "5511999999999", // Mocked for now, if you implement userWhatsApp global variable, change this
                paymentMethod: 'PIX'
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('pixCodeCopy').value = data.pix_code;
            document.getElementById('pixQrcode').src = data.qr_code_url || "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(data.pix_code);
            
            document.getElementById('pixLoading').style.display = 'none';
            document.getElementById('pixData').style.display = 'block';
        } else {
            alert("Erro ao conectar na SigiloPay: " + data.error);
            backToCheckout();
        }
        
    } catch (error) {
        alert("Erro ao gerar o PIX. Tente novamente.");
        backToCheckout();
    }
};

window.copyPixCode = () => {
    const copyText = document.getElementById('pixCodeCopy');
    copyText.select();
    copyText.setSelectionRange(0, 99999);
    document.execCommand("copy");
    showToast("Código PIX copiado!");
};

window.processCreditCard = () => {
    showToast("Processando pagamento via SigiloPay...");
    setTimeout(() => {
        alert("Pagamento aprovado com sucesso! Seu pedido está sendo preparado.");
        cart = [];
        updateCartUI();
        closeCheckout();
    }, 2000);
};

// Utils
function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Events
categoryBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderProducts(e.target.getAttribute('data-category'), document.getElementById('searchInput').value);
    });
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    const activeCat = document.querySelector('.category-btn.active').getAttribute('data-category');
    renderProducts(activeCat, e.target.value);
});

// Init
document.addEventListener('DOMContentLoaded', () => {
    // Para facilitar o teste, vamos sempre limpar o cache inicial
    localStorage.clear();

    if(localStorage.getItem('ageVerified') !== 'true') {
        document.getElementById('ageGate').classList.remove('hidden');
    } else if (localStorage.getItem('onboardingComplete') !== 'true') {
        document.getElementById('ageGate').classList.add('hidden');
        document.getElementById('cepGate').classList.add('active');
    } else {
        document.getElementById('ageGate').classList.add('hidden');
    }
    
    renderProducts();
});

// Age Gate & Onboarding Init Logic
window.acceptAge = () => {
    document.getElementById('ageGate').classList.add('hidden');
    localStorage.setItem('ageVerified', 'true');
    // Start Onboarding
    document.getElementById('cepGate').classList.add('active');
};

window.rejectAge = () => {
    alert("Você precisa ter 18 anos ou mais para acessar o Zé Delivery.");
    window.location.href = "https://www.google.com";
};
