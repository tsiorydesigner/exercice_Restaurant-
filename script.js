// Données initiales
let menuItems = [
    { id: 1, name: 'Kabaro sy henakisoa', price: 8500, category: 'Plat Malagasy', description: 'Kabaro (poulet fumé) avec henakisoa (sauce tomate épicée)' },
    { id: 2, name: 'Ravitoto sy henakisoa', price: 7500, category: 'Plat Malagasy', description: 'Feuilles de manioc pilées avec sauce tomate et viande' },
    { id: 3, name: 'Gana sy akoho', price: 9500, category: 'Plat Malagasy', description: 'Gana (haricots rouges) avec poulet local' },
    { id: 4, name: 'Mofo anana sy henabolina', price: 6000, category: 'Plat Malagasy', description: 'Boulettes de viandes avec brèdes malagasy' },
    { id: 5, name: 'Tongon-tromby sy tsaramaso', price: 8800, category: 'Plat Malagasy', description: 'Tripes avec haricots secs et épices locales' },
    { id: 6, name: 'Henambolina', price: 7200, category: 'Plat Malagasy', description: 'Viande en sauce avec accompagnement traditionnel' },
    { id: 7, name: 'Romy voatabia', price: 6500, category: 'Plat Malagasy', description: 'Poulet grillé aux trois viandes avec tomates cerises' },
    { id: 8, name: 'Kitoza saosy gasy', price: 8000, category: 'Plat Malagasy', description: 'Lard fumé avec sauce malagasy traditionnelle' },
    { id: 9, name: 'Lasary sy kitoza', price: 5500, category: 'Entrée', description: 'Salade de carottes rapées avec lard fumé' },
    { id: 10, name: 'Sakay sy vary', price: 5000, category: 'Accompagnement', description: 'Riz blanc avec piments forts et condiments' }
];

let cart = [];

let reservations = [
    { id: 1, name: 'Jean Dupont', date: '2026-03-31', time: '19:00', guests: 4, phone: '555-0123', dish: 'Kabaro sy henakisoa' },
    { id: 2, name: 'Marie Martin', date: '2026-04-01', time: '20:00', guests: 2, phone: '555-0124', dish: 'Ravitoto sy henakisoa' }
];

// Données de paiement
let invoiceItems = [];
let payments = [
    { id: 'FAC-001', date: '2026-03-29', items: 'Kabaro sy henakisoa x2, Riz x2', total: 27000, received: 30000, change: 3000 },
    { id: 'FAC-002', date: '2026-03-30', items: 'Gana sy akoho, Vary', total: 14500, received: 15000, change: 500 },
    { id: 'FAC-003', date: '2026-03-30', items: 'Ravitoto x3, Mofo anana x2', total: 34500, received: 50000, change: 15500 }
];

// Données de vente pour les statistiques
let salesData = {
    monday: 12500,
    tuesday: 18200,
    wednesday: 9800,
    thursday: 21500,
    friday: 25000,
    saturday: 23800,
    sunday: 15600
};

let dishPopularity = {
    'Kabaro sy henakisoa': 45,
    'Ravitoto sy henakisoa': 38,
    'Gana sy akoho': 32,
    'Mofo anana sy henabolina': 28,
    'Tongon-tromby sy tsaramaso': 25,
    'Henambolina': 22,
    'Romy voatabia': 18,
    'Kitoza saosy gasy': 15,
    'Lasary sy kitoza': 12,
    'Sakay sy vary': 20
};

// Fonctions pour les actions rapides
function quickAction(action) {
    switch(action) {
        case 'new-reservation':
            // Basculer vers l'onglet réservations et scroller vers le formulaire
            switchTab('reservations');
            setTimeout(() => {
                document.getElementById('reservation-form').scrollIntoView({ behavior: 'smooth' });
                document.getElementById('customer-name').focus();
            }, 300);
            break;
            
        case 'check-in':
            showMessage('Fonctionnalité Check-in Rapide en développement', 'info');
            break;
            
        case 'room-service':
            switchTab('menu');
            showMessage('Sélectionnez des articles pour le room service', 'info');
            break;
            
        case 'housekeeping':
            showMessage('Demande de ménage urgent envoyée à l\'équipe', 'success');
            break;
            
        case 'maintenance':
            showMessage('Ticket de maintenance créé', 'success');
            break;
            
        case 'reports':
            showMessage('Génération des rapports journaliers...', 'info');
            setTimeout(() => {
                showMessage('Rapports prêts pour téléchargement', 'success');
            }, 2000);
            break;
            
        default:
            showMessage('Action non reconnue', 'error');
    }
}

// Fonction utilitaire pour basculer les onglets
function switchTab(tabName) {
    const tabs = document.querySelectorAll('.nav-tab');
    const contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        if (tab.getAttribute('data-tab') === tabName) {
            tab.click();
        }
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
    initializeTabs();
    renderMenu();
    renderReservations();
    initializeReservationForm();
    updateCartDisplay();
    initializePaymentMenu();
    renderPayments();
    renderPopularDishes();
    updateDashboardStats();
});

// --- PERSISTANCE DES DONNÉES ---
function saveToLocalStorage() {
    localStorage.setItem('restaurant_reservations', JSON.stringify(reservations));
    localStorage.setItem('restaurant_payments', JSON.stringify(payments));
    localStorage.setItem('restaurant_sales', JSON.stringify(salesData));
    localStorage.setItem('restaurant_popularity', JSON.stringify(dishPopularity));
}

function loadFromLocalStorage() {
    const storedReservations = localStorage.getItem('restaurant_reservations');
    if (storedReservations) reservations = JSON.parse(storedReservations);

    const storedPayments = localStorage.getItem('restaurant_payments');
    if (storedPayments) payments = JSON.parse(storedPayments);

    const storedSales = localStorage.getItem('restaurant_sales');
    if (storedSales) salesData = JSON.parse(storedSales);

    const storedPopularity = localStorage.getItem('restaurant_popularity');
    if (storedPopularity) dishPopularity = JSON.parse(storedPopularity);
}

// Gestion des onglets
function initializeTabs() {
    const tabs = document.querySelectorAll('.nav-tab');
    const contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Retirer la classe active de tous les onglets et contenus
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Ajouter la classe active à l'onglet et au contenu cliqués
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Rendre le menu
function renderMenu(itemsToRender = menuItems) {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;
    menuGrid.innerHTML = '';
    
    itemsToRender.forEach(item => {
        const menuItemElement = createMenuItemElement(item);
        menuGrid.appendChild(menuItemElement);
    });
}

function filterMenu() {
    const searchTerm = document.getElementById('menu-search').value.toLowerCase();
    const filteredItems = menuItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm) || 
        item.category.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );
    renderMenu(filteredItems);
}

function createMenuItemElement(item) {
    const div = document.createElement('div');
    div.className = 'menu-item';
    div.innerHTML = `
        <div class="menu-item-header">
            <h3>${item.name}</h3>
            <span class="menu-category">${item.category}</span>
        </div>
        <p class="menu-description">${item.description}</p>
        <div class="menu-footer">
            <p class="menu-price">${item.price.toLocaleString('fr-MG')} Ar</p>
            <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                <i class="fas fa-plus"></i>
                Ajouter
            </button>
        </div>
    `;
    return div;
}

// Fonction pour ajouter un article au panier
function addToCart(itemId) {
    const item = menuItems.find(m => m.id === itemId);
    if (item) {
        const existingItem = cart.find(c => c.id === itemId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        updateCartDisplay();
        // Mettre à jour la popularité
        if (dishPopularity[item.name] !== undefined) {
            dishPopularity[item.name] += 1;
        } else {
            dishPopularity[item.name] = 1;
        }
        renderPopularDishes();
        showMessage(`${item.name} ajouté au panier!`, 'success');
    }
}

// Fonction pour mettre à jour l'affichage du panier
function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `${total.toLocaleString('fr-MG')} Ar`;
    }
}

// Fonction pour afficher le panier
function showCart() {
    if (cart.length === 0) {
        showMessage('Votre panier est vide', 'info');
        return;
    }
    
    let cartContent = '<div class="cart-modal"><h3>Votre Panier</h3><div class="cart-items">';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartContent += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price.toLocaleString('fr-MG')} Ar × ${item.quantity}</p>
                </div>
                <div class="cart-item-actions">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeFromCart(${item.id})" class="remove-btn">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div class="cart-item-total">${itemTotal.toLocaleString('fr-MG')} Ar</div>
            </div>
        `;
    });
    
    cartContent += `</div><div class="cart-summary">
        <h4>Total: ${total.toLocaleString('fr-MG')} Ar</h4>
        <button onclick="clearCart()" class="clear-cart-btn">Vider le panier</button>
        <button onclick="checkout()" class="checkout-btn">Commander</button>
    </div></div>`;
    
    showModal(cartContent);
}

// Fonction pour mettre à jour la quantité
function updateQuantity(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartDisplay();
            showCart(); // Rafraîchir l'affichage du panier
        }
    }
}

// Fonction pour supprimer du panier
function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    updateCartDisplay();
    showCart(); // Rafraîchir l'affichage du panier
    showMessage('Article supprimé du panier', 'info');
}

// Fonction pour vider le panier
function clearCart() {
    cart = [];
    updateCartDisplay();
    closeModal();
    showMessage('Panier vidé', 'info');
}

// Fonction pour passer commande
function checkout() {
    if (cart.length === 0) {
        showMessage('Votre panier est vide', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Mettre à jour les données de vente
    updateSalesData(total);
    
    // Mettre à jour la popularité des plats
    cart.forEach(item => {
        if (dishPopularity[item.name] !== undefined) {
            dishPopularity[item.name] += item.quantity;
        } else {
            dishPopularity[item.name] = item.quantity;
        }
    });
    
    // Ajouter aux paiements
    const payment = {
        id: 'FAC-' + String(payments.length + 1).padStart(3, '0'),
        date: new Date().toISOString().split('T')[0],
        items: cart.map(i => `${i.name} x${i.quantity}`).join(', '),
        total: total,
        received: total,
        change: 0
    };
    payments.unshift(payment);
    
    showMessage(`Commande passée! Total: ${total.toLocaleString('fr-MG')} Ar`, 'success');
    saveToLocalStorage();
    cart = [];
    updateCartDisplay();
    closeModal();
    
    // Mettre à jour les dashboards
    renderPopularDishes();
    renderPayments();
    updateDashboardStats();
    
    // Basculer vers l'onglet commandes
    setTimeout(() => {
        switchTab('orders');
    }, 2000);
}

// Fonction pour afficher une modale
function showModal(content) {
    // Supprimer la modale existante si elle existe
    closeModal();
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeModal()">
                <i class="fas fa-times"></i>
            </button>
            ${content}
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Fonction pour fermer la modale
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        document.body.removeChild(modal);
    }
}

// Rendre les réservations
function renderReservations() {
    const tbody = document.getElementById('reservations-tbody');
    tbody.innerHTML = '';
    
    reservations.forEach(reservation => {
        const row = createReservationRow(reservation);
        tbody.appendChild(row);
    });
}

function createReservationRow(reservation) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${reservation.name}</td>
        <td>${reservation.date}</td>
        <td>${reservation.time}</td>
        <td>${reservation.guests}</td>
        <td>${reservation.phone}</td>
        <td><span class="dish-badge">${reservation.dish}</span></td>
    `;
    return tr;
}

// Mettre à jour les statistiques
function updateStats() {
    document.getElementById('reservation-count').textContent = reservations.length;
    document.getElementById('menu-count').textContent = menuItems.length;
}

// Initialiser le formulaire de réservation
function initializeReservationForm() {
    const form = document.getElementById('reservation-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addReservation();
    });
}

// Ajouter une réservation
function addReservation() {
    const name = document.getElementById('customer-name').value.trim();
    const date = document.getElementById('reservation-date').value;
    const time = document.getElementById('reservation-time').value;
    const guests = parseInt(document.getElementById('guest-count').value) || 1;
    const phone = document.getElementById('phone-number').value.trim();
    const dish = document.getElementById('dish-select').value;
    
    if (!name || !date || !time || !dish) {
        showMessage('Veuillez remplir tous les champs obligatoires.', 'error');
        return;
    }
    
    const newReservation = {
        id: reservations.length > 0 ? Math.max(...reservations.map(r => r.id)) + 1 : 1,
        name,
        date,
        time,
        guests,
        phone,
        dish
    };
    
    reservations.push(newReservation);
    renderReservations();
    saveToLocalStorage();
    updateStats();
    
    // Réinitialiser le formulaire
    document.getElementById('reservation-form').reset();
    
    showMessage('Réservation ajoutée avec succès!', 'success');
}

// Afficher un message
function showMessage(message, type) {
    // Créer l'élément de message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Style du message
    let bgColor = '#10b981'; // success (vert)
    if (type === 'error') bgColor = '#ef4444'; // error (rouge)
    if (type === 'info') bgColor = '#3b82f6'; // info (bleu)
    
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        color: white;
        font-weight: 500;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        background-color: ${bgColor};
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        max-width: 300px;
    `;
    
    document.body.appendChild(messageDiv);
    
    // Animer l'entrée
    setTimeout(() => {
        messageDiv.style.transform = 'translateX(0)';
    }, 100);
    
    // Retirer après 3 secondes
    setTimeout(() => {
        messageDiv.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(messageDiv)) {
                document.body.removeChild(messageDiv);
            }
        }, 300);
    }, 3000);
}

// Fonctions utilitaires pour la gestion future des commandes
function initializeOrderSystem() {
    // Cette fonction sera implémentée lorsque le système de commandes sera prêt
    console.log('Système de commandes initialisé');
}

// Validation des dates (empêcher les réservations pour les dates passées)
function validateDate(input) {
    const selectedDate = new Date(input.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        input.setCustomValidity('La réservation ne peut pas être pour une date passée.');
    } else {
        input.setCustomValidity('');
    }
}

// Ajouter un écouteur d'événements pour la validation de date
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('reservation-date');
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            validateDate(this);
        });
        
        // Définir la date minimale à aujourd'hui
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});

// Animation des cartes de statistiques au chargement
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach((stat, index) => {
        setTimeout(() => {
            stat.style.animation = 'fadeInUp 0.5s ease forwards';
        }, index * 100);
    });
}

// Ajouter l'animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Appeler l'animation lorsque l'onglet home est actif
document.addEventListener('DOMContentLoaded', function() {
    const homeTab = document.querySelector('[data-tab="home"]');
    if (homeTab) {
        homeTab.addEventListener('click', function() {
            setTimeout(animateStats, 100);
        });
    }
    
    // Animer au chargement initial si l'onglet home est actif
    if (document.getElementById('home').classList.contains('active')) {
        animateStats();
    }
});

// ==================== SYSTÈME DE PAIEMENT ====================

// Initialiser le menu de paiement
function initializePaymentMenu() {
    const paymentGrid = document.getElementById('payment-menu-grid');
    if (!paymentGrid) return;
    
    paymentGrid.innerHTML = '';
    menuItems.forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'payment-item-btn';
        btn.innerHTML = `
            <span class="payment-item-name">${item.name}</span>
            <span class="payment-item-price">${item.price.toLocaleString('fr-MG')} Ar</span>
        `;
        btn.onclick = () => addToInvoice(item);
        paymentGrid.appendChild(btn);
    });
    
    // Mettre à jour la date de la facture
    const dateEl = document.getElementById('invoice-date');
    if (dateEl) {
        const now = new Date();
        dateEl.textContent = now.toLocaleDateString('fr-FR', { 
            day: '2-digit', month: 'long', year: 'numeric', 
            hour: '2-digit', minute: '2-digit' 
        });
    }
}

// Ajouter un article à la facture
function addToInvoice(item) {
    const existing = invoiceItems.find(i => i.id === item.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        invoiceItems.push({ ...item, quantity: 1 });
    }
    renderInvoice();
    calculateChange();
}

// Rendre la facture
function renderInvoice() {
    const container = document.getElementById('invoice-items');
    if (!container) return;
    
    if (invoiceItems.length === 0) {
        container.innerHTML = '<p class="invoice-empty">Aucun article sélectionné</p>';
        document.getElementById('invoice-subtotal').textContent = '0 Ar';
        document.getElementById('invoice-total').textContent = '0 Ar';
        return;
    }
    
    let total = 0;
    container.innerHTML = '';
    invoiceItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        container.innerHTML += `
            <div class="invoice-item">
                <div class="invoice-item-left">
                    <span class="invoice-item-qty">${item.quantity}x</span>
                    <span class="invoice-item-name">${item.name}</span>
                </div>
                <div class="invoice-item-right">
                    <span class="invoice-item-price">${itemTotal.toLocaleString('fr-MG')} Ar</span>
                    <button class="invoice-item-remove" onclick="removeInvoiceItem(${item.id})">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    document.getElementById('invoice-subtotal').textContent = total.toLocaleString('fr-MG') + ' Ar';
    document.getElementById('invoice-total').textContent = total.toLocaleString('fr-MG') + ' Ar';
}

// Supprimer un article de la facture
function removeInvoiceItem(itemId) {
    const index = invoiceItems.findIndex(i => i.id === itemId);
    if (index > -1) {
        if (invoiceItems[index].quantity > 1) {
            invoiceItems[index].quantity -= 1;
        } else {
            invoiceItems.splice(index, 1);
        }
    }
    renderInvoice();
    calculateChange();
}

// Calculer la monnaie
function calculateChange() {
    const receivedInput = document.getElementById('amount-received');
    const changeDisplay = document.getElementById('change-display');
    if (!receivedInput || !changeDisplay) return;
    
    const total = invoiceItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const received = parseFloat(receivedInput.value) || 0;
    const change = received - total;
    
    if (received === 0) {
        changeDisplay.textContent = '0 Ar';
        changeDisplay.className = 'change-display';
    } else if (change >= 0) {
        changeDisplay.textContent = change.toLocaleString('fr-MG') + ' Ar';
        changeDisplay.className = 'change-display change-positive';
    } else {
        changeDisplay.textContent = 'Manque: ' + Math.abs(change).toLocaleString('fr-MG') + ' Ar';
        changeDisplay.className = 'change-display change-negative';
    }
}

// Définir un montant rapide
function setAmount(amount) {
    const input = document.getElementById('amount-received');
    if (input) {
        input.value = amount;
        calculateChange();
    }
}

// Encaisser le paiement
function processPayment() {
    if (invoiceItems.length === 0) {
        showMessage('Aucun article dans la facture', 'error');
        return;
    }
    
    const total = invoiceItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const received = parseFloat(document.getElementById('amount-received').value) || 0;
    const change = received - total;
    
    if (received < total) {
        showMessage('Le montant reçu est insuffisant', 'error');
        return;
    }
    
    // Créer l'enregistrement de paiement
    const payment = {
        id: 'FAC-' + String(payments.length + 1).padStart(3, '0'),
        date: new Date().toISOString().split('T')[0],
        items: invoiceItems.map(i => `${i.name} x${i.quantity}`).join(', '),
        total: total,
        received: received,
        change: change
    };
    
    payments.unshift(payment);
    renderPayments();
    saveToLocalStorage();
    
    // Mettre à jour les ventes
    updateSalesData(total);
    
    showMessage(`Paiement encaissé! Monnaie: ${change.toLocaleString('fr-MG')} Ar`, 'success');
    clearInvoice();
    updateDashboardStats();
}

// Générer un rapport PDF professionnel de la facture actuelle
function generateInvoicePDF() {
    if (invoiceItems.length === 0) {
        showMessage('Aucun article dans la facture', 'error');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Configuration du document
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let currentY = 20;

    // En-tête (Logo / Nom du restaurant)
    doc.setFontSize(24);
    doc.setTextColor(220, 38, 38); // Couleur primaire #dc2626
    doc.text('HOTELIN-TSIKA', pageWidth / 2, currentY, { align: 'center' });
    
    currentY += 10;
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text('Système de Gestion de Restaurant', pageWidth / 2, currentY, { align: 'center' });

    currentY += 15;
    doc.setDrawColor(229, 231, 235);
    doc.line(margin, currentY, pageWidth - margin, currentY);

    // Informations de la facture
    currentY += 10;
    doc.setFontSize(10);
    doc.setTextColor(17, 24, 39);
    doc.setFont(undefined, 'bold');
    doc.text(`N° Facture: FAC-${Date.now().toString().slice(-6)}`, margin, currentY);
    
    doc.setFont(undefined, 'normal');
    const dateStr = new Date().toLocaleDateString('fr-FR', { 
        day: '2-digit', month: 'long', year: 'numeric', 
        hour: '2-digit', minute: '2-digit' 
    });
    doc.text(`Date: ${dateStr}`, pageWidth - margin, currentY, { align: 'right' });

    // Préparation des données pour le tableau
    const total = invoiceItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const tableData = invoiceItems.map(item => [
        item.name,
        `${item.price.toLocaleString('fr-MG')} Ar`,
        item.quantity.toString(),
        `${(item.price * item.quantity).toLocaleString('fr-MG')} Ar`
    ]);

    // Création du tableau avec autoTable
    doc.autoTable({
        startY: currentY + 10,
        head: [['Désignation', 'Prix Unitaire', 'Qté', 'Total']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [220, 38, 38], halign: 'center' },
        columnStyles: {
            1: { halign: 'right' },
            2: { halign: 'center' },
            3: { halign: 'right' }
        },
        margin: { left: margin, right: margin }
    });

    currentY = doc.lastAutoTable.finalY + 15;

    // Section des totaux
    doc.setFontSize(10);
    doc.text('Sous-total:', pageWidth - 70, currentY);
    doc.text(`${total.toLocaleString('fr-MG')} Ar`, pageWidth - margin, currentY, { align: 'right' });

    currentY += 10;
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('TOTAL:', pageWidth - 70, currentY);
    doc.text(`${total.toLocaleString('fr-MG')} Ar`, pageWidth - margin, currentY, { align: 'right' });

    // Détails du paiement
    currentY += 15;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    const received = parseFloat(document.getElementById('amount-received').value || 0);
    doc.text(`Montant Reçu: ${received.toLocaleString('fr-MG')} Ar`, margin, currentY);
    doc.text(`Monnaie Rendue: ${(received - total).toLocaleString('fr-MG')} Ar`, margin, currentY + 7);

    // Message de remerciement
    currentY += 30;
    doc.setFontSize(11);
    doc.setFont(undefined, 'italic');
    doc.setTextColor(107, 114, 128);
    doc.text('Merci de votre visite et à bientôt chez Hotelin-tsika !', pageWidth / 2, currentY, { align: 'center' });

    // Sauvegarde du fichier
    doc.save(`Facture_HotelinTsika_${Date.now().toString().slice(-6)}.pdf`);
    showMessage('Facture PDF générée avec succès !', 'success');
}

// Vider la facture
function clearInvoice() {
    invoiceItems = [];
    renderInvoice();
    document.getElementById('amount-received').value = '';
    calculateChange();
    
    // Mettre à jour la date
    const dateEl = document.getElementById('invoice-date');
    if (dateEl) {
        const now = new Date();
        dateEl.textContent = now.toLocaleDateString('fr-FR', { 
            day: '2-digit', month: 'long', year: 'numeric', 
            hour: '2-digit', minute: '2-digit' 
        });
    }
}

// Rendre l'historique des paiements
function renderPayments() {
    const tbody = document.getElementById('payments-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    payments.forEach(payment => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><span class="invoice-id">${payment.id}</span></td>
            <td>${payment.date}</td>
            <td class="payment-items-cell">${payment.items}</td>
            <td><strong>${payment.total.toLocaleString('fr-MG')} Ar</strong></td>
            <td>${payment.received.toLocaleString('fr-MG')} Ar</td>
            <td><span class="change-badge">${payment.change.toLocaleString('fr-MG')} Ar</span></td>
        `;
        tbody.appendChild(tr);
    });
}

// Exporter les paiements en CSV
function exportPaymentsToCSV() {
    if (payments.length === 0) {
        showMessage('Aucun paiement à exporter', 'error');
        return;
    }

    // En-têtes CSV
    const headers = ['N° Facture', 'Date', 'Articles', 'Total (Ar)', 'Montant Reçu (Ar)', 'Monnaie (Ar)'];
    
    // Convertir les données en lignes CSV
    const rows = payments.map(p => [
        p.id,
        p.date,
        `"${p.items.replace(/"/g, '""')}"`, // Gérer les guillemets et virgules dans les articles
        p.total,
        p.received,
        p.change
    ]);

    // Combiner tout en une chaîne CSV
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');

    // Créer un blob et déclencher le téléchargement
    // Utilisation de \ufeff (BOM) pour assurer le support UTF-8 dans Excel
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `historique_paiements_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showMessage('Exportation CSV réussie !', 'success');
}

// Mettre à jour les données de vente
function updateSalesData(amount) {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[new Date().getDay()];
    salesData[today] += amount;
}

// ==================== GESTION DES STOCKS ====================

// Rendre le tableau des stocks
function renderStock() {
    const tbody = document.getElementById('stock-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    stockItems.forEach(item => {
        const isLow = item.quantity <= item.minQuantity;
        const tr = document.createElement('tr');
        if (isLow) tr.className = 'low-stock-row';
        tr.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td><span class="category-badge">${item.category}</span></td>
            <td>${item.quantity}</td>
            <td>${item.unit}</td>
            <td>${item.minQuantity}</td>
            <td>
                ${isLow 
                    ? '<span class="stock-alert-badge"><i class="fas fa-exclamation-triangle"></i> Stock Bas</span>' 
                    : '<span class="stock-ok-badge"><i class="fas fa-check-circle"></i> OK</span>'}
            </td>
            <td>
                <div class="stock-actions">
                    <button class="stock-add-btn" onclick="adjustStock(${item.id}, 1)" title="Ajouter">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="stock-remove-btn" onclick="adjustStock(${item.id}, -1)" title="Retirer">
                        <i class="fas fa-minus"></i>
                    </button>
                    <button class="stock-delete-btn" onclick="deleteStock(${item.id})" title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    renderStockAlerts();
}

// Ajuster le stock
function adjustStock(itemId, change) {
    const item = stockItems.find(s => s.id === itemId);
    if (item) {
        item.quantity = Math.max(0, item.quantity + change);
        renderStock();
        saveToLocalStorage();
        renderDashboardStockAlerts();
        if (item.quantity <= item.minQuantity) {
            showMessage(`Attention: ${item.name} en stock bas!`, 'error');
        }
    }
}

// Supprimer un article du stock
function deleteStock(itemId) {
    stockItems = stockItems.filter(s => s.id !== itemId);
    renderStock();
    saveToLocalStorage();
    renderDashboardStockAlerts();
    showMessage('Ingrédient supprimé du stock', 'info');
}

// Rendre les alertes de stock
function renderStockAlerts() {
    const container = document.getElementById('alerts-container');
    if (!container) return;
    
    const lowStock = stockItems.filter(s => s.quantity <= s.minQuantity);
    const alertsSection = document.getElementById('stock-alerts-section');
    
    if (lowStock.length === 0) {
        container.innerHTML = '<p class="no-alerts"><i class="fas fa-check-circle"></i> Aucune alerte de stock</p>';
        if (alertsSection) alertsSection.style.display = 'none';
        return;
    }
    
    if (alertsSection) alertsSection.style.display = 'block';
    container.innerHTML = '';
    lowStock.forEach(item => {
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert-item';
        alertDiv.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <div class="alert-info">
                <strong>${item.name}</strong>
                <span>Stock: ${item.quantity} ${item.unit} (min: ${item.minQuantity})</span>
            </div>
            <button class="alert-restock-btn" onclick="adjustStock(${item.id}, 10)">
                <i class="fas fa-truck"></i> Réapprovisionner
            </button>
        `;
        container.appendChild(alertDiv);
    });
}

// Initialiser le formulaire de stock
function initializeStockForm() {
    const form = document.getElementById('stock-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('ingredient-name').value.trim();
        const quantity = parseInt(document.getElementById('ingredient-quantity').value);
        const unit = document.getElementById('ingredient-unit').value;
        const minQuantity = parseInt(document.getElementById('ingredient-min').value);
        const category = document.getElementById('ingredient-category').value;
        
        const newItem = {
            id: stockItems.length > 0 ? Math.max(...stockItems.map(s => s.id)) + 1 : 1,
            name,
            category,
            quantity,
            unit,
            minQuantity
        };
        
        stockItems.push(newItem);
        renderStock();
        saveToLocalStorage();
        renderDashboardStockAlerts();
        form.reset();
        showMessage('Ingrédient ajouté au stock!', 'success');
    });
}

// ==================== DASHBOARD STATISTIQUES ====================

// Rendre les plats populaires
function renderPopularDishes() {
    const container = document.getElementById('popular-dishes');
    if (!container) return;
    
    const sorted = Object.entries(dishPopularity)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    const maxOrders = sorted[0] ? sorted[0][1] : 1;
    
    container.innerHTML = '';
    sorted.forEach(([name, count], index) => {
        const percentage = (count / maxOrders) * 100;
        const div = document.createElement('div');
        div.className = 'popular-dish-item';
        div.innerHTML = `
            <div class="dish-rank">${index + 1}</div>
            <div class="dish-info">
                <span class="dish-name">${name}</span>
                <div class="dish-bar-container">
                    <div class="dish-bar" style="width: ${percentage}%"></div>
                </div>
            </div>
            <span class="dish-count">${count} cmd</span>
        `;
        container.appendChild(div);
    });
}

// Rendre les alertes de stock sur le dashboard
function renderDashboardStockAlerts() {
    const container = document.getElementById('dashboard-stock-alerts');
    if (!container) return;
    
    const lowStock = stockItems.filter(s => s.quantity <= s.minQuantity);
    
    if (lowStock.length === 0) {
        container.innerHTML = '<p class="no-alerts"><i class="fas fa-check-circle"></i> Tous les stocks sont OK</p>';
        return;
    }
    
    container.innerHTML = '';
    lowStock.forEach(item => {
        const div = document.createElement('div');
        div.className = 'dashboard-alert-item';
        div.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <span>${item.name}</span>
            <span class="alert-qty">${item.quantity} ${item.unit}</span>
        `;
        container.appendChild(div);
    });
}

// Mettre à jour les statistiques du dashboard
function updateDashboardStats() {
    // Réservations
    const reservationCount = document.getElementById('reservation-count');
    if (reservationCount) reservationCount.textContent = reservations.length;
    
    // Revenus du jour
    const dailyRevenue = document.getElementById('daily-revenue');
    if (dailyRevenue) {
        const today = new Date().toISOString().split('T')[0];
        const todayPayments = payments.filter(p => p.date === today);
        const todayTotal = todayPayments.reduce((sum, p) => sum + p.total, 0);
        dailyRevenue.textContent = todayTotal.toLocaleString('fr-MG') + ' Ar';
    }
    
    // Commandes aujourd'hui
    const ordersToday = document.getElementById('orders-today');
    if (ordersToday) {
        const today = new Date().toISOString().split('T')[0];
        const todayOrders = payments.filter(p => p.date === today);
        ordersToday.textContent = todayOrders.length;
    }
    
    // Commandes en attente
    const ordersPending = document.getElementById('orders-pending');
    if (ordersPending) ordersPending.textContent = cart.length;
    
    // Commandes servies
    const ordersServed = document.getElementById('orders-served');
    if (ordersServed) ordersServed.textContent = payments.length;
    
    // Total ventes
    const totalSales = document.getElementById('total-sales');
    if (totalSales) {
        const total = payments.reduce((sum, p) => sum + p.total, 0);
        totalSales.textContent = total.toLocaleString('fr-MG') + ' Ar';
    }
    
    // Informations système
    const systemInfo = document.getElementById('system-info');
    if (systemInfo) {
        systemInfo.innerHTML = `
            <p><i class="fas fa-utensils"></i> ${menuItems.length} plats disponibles</p>
            <p><i class="fas fa-shopping-cart"></i> ${cart.length} articles en panier</p>
            <p><i class="fas fa-receipt"></i> ${payments.length} paiements enregistrés</p>
        `;
    }
}
