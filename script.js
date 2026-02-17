// --- Configuration ---
const CONFIG = {
    webhookUrl: 'https://tarcisio-n8n.n7c6c8.easypanel.host/webhook-test/cedc5a8d-3657-4332-b77a-4aed96e20eba',
    whatsappNumber: '5511999999999', // Replace with real number
    sessionStorageKey: 'petshop_session_id'
};

// --- State Management ---
const state = {
    sessionId: null,
    isChatOpen: false,
    currentView: 'home'
};

// --- Mock Data (Simulating Supabase) ---
const services = [
    {
        icon: 'ph ph-shower',
        title: 'Banho e Tosa',
        description: 'Banhos relaxantes com produtos hipoalergênicos e tosas que valorizam a beleza do seu pet.'
    },
    {
        icon: 'ph ph-scissors',
        title: 'Tosa na Tesoura',
        description: 'Acabamento perfeito e delicado para pets que precisam de um cuidado extra na modelagem.'
    },
    {
        icon: 'ph ph-first-aid',
        title: 'Veterinário',
        description: 'Consultas de rotina e emergência com profissionais dedicados à saúde do seu animal.'
    },
    {
        icon: 'ph ph-syringe',
        title: 'Vacinação',
        description: 'Mantenha a carteirinha em dia com as principais vacinas importadas.'
    },
    {
        icon: 'ph ph-house',
        title: 'Hotelzinho',
        description: 'Hospedagem segura e divertida com monitoramento 24h para quando você viajar.'
    },
    {
        icon: 'ph ph-bone',
        title: 'Pet Shop',
        description: 'As melhores marcas de ração, brinquedos e acessórios para diversão garantida.'
    }
];

const gallery = [
    'https://images.unsplash.com/photo-1591852656372-9e9008984955?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1597595242502-3c7d6d74421b?q=80&w=1974&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?q=80&w=2071&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=1988&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1964&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?q=80&w=1976&auto=format&fit=crop'
];

const testimonials = [
    {
        text: "O melhor lugar para o meu Rex! Ele volta sempre cheiroso e feliz. A equipe é super atenciosa.",
        name: "Ana Silva",
        pet: "Tutora do Rex",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        text: "Confiança total no trabalho deles. O serviço de táxi dog me ajuda muito na correria do dia a dia.",
        name: "Carlos Mendes",
        pet: "Tutor da Mel",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        text: "A tosa na tesoura ficou impecável. Nunca vi meu Poodle tão lindo. Recomendo demais!",
        name: "Mariana Costa",
        pet: "Tutora do Bob",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    }
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initSession();
    renderServices();
    renderGallery();
    renderTestimonials();
    setupEventListeners();
    setupNavigation();
});

// --- Logic ---

function initSession() {
    let storedSession = localStorage.getItem(CONFIG.sessionStorageKey);
    if (!storedSession) {
        // Fallback for older browsers or insecure contexts
        if (typeof crypto !== 'undefined' && crypto.randomUUID) {
            storedSession = crypto.randomUUID();
        } else {
            storedSession = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
        }
        localStorage.setItem(CONFIG.sessionStorageKey, storedSession);
    }
    state.sessionId = storedSession;
    console.log('Session ID initialized:', state.sessionId);
}

// Rendering Functions
function renderServices() {
    const container = document.querySelector('.services-grid');
    if (!container) return;

    container.innerHTML = services.map(service => `
        <div class="service-card">
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        </div>
    `).join('');
}

function renderGallery() {
    const container = document.querySelector('.gallery-grid');
    if (!container) return;

    container.innerHTML = gallery.map(img => `
        <div class="gallery-item">
            <img src="${img}" alt="Pet feliz no PetShop" loading="lazy">
        </div>
    `).join('');
}

function renderTestimonials() {
    const container = document.querySelector('.testimonials-slider');
    if (!container) return;

    container.innerHTML = testimonials.map(t => `
        <div class="testimonial-card">
            <i class="ph-fill ph-quotes quote-icon"></i>
            <p class="testimonial-text">"${t.text}"</p>
            <div class="client-info">
                <img src="${t.avatar}" alt="${t.name}" class="client-avatar">
                <div class="client-details">
                    <h4>${t.name}</h4>
                    <span>${t.pet}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Interaction & Navigation
function setupNavigation() {
    // Handle link clicks for smooth SPA experience
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            // Only navigate if it's a known section
            if (document.getElementById(targetId)) {
                navigateTo(targetId);
            }
        });
    });

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navList = document.querySelector('.nav-list');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            const isFlex = navList.style.display === 'flex';
            if (isFlex) {
                navList.style.display = 'none';
                menuBtn.innerHTML = '<i class="ph ph-list"></i>';
            } else {
                navList.style.display = 'flex';
                navList.style.flexDirection = 'column';
                navList.style.position = 'absolute';
                navList.style.top = '80px';
                navList.style.left = '0';
                navList.style.width = '100%';
                navList.style.backgroundColor = 'white';
                navList.style.padding = '20px';
                navList.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
                menuBtn.innerHTML = '<i class="ph ph-x"></i>';
            }
        });
    }
}

function navigateTo(sectionId) {
    // Remove active class from all sections
    document.querySelectorAll('section').forEach(sec => {
        sec.classList.add('hidden');
        sec.classList.remove('active');
    });

    // Add active to target
    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('active');
        // Scroll to top
        window.scrollTo(0, 0);
    }

    // Update nav active state
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });

    // Close mobile menu if open
    const navList = document.querySelector('.nav-list');
    if (window.innerWidth <= 768 && navList) {
        navList.style.display = 'none';
        const menuBtn = document.querySelector('.mobile-menu-btn');
        if (menuBtn) menuBtn.innerHTML = '<i class="ph ph-list"></i>';
    }
}

function setupEventListeners() {
    // Chat Widget
    const chatToggle = document.getElementById('chat-toggle');
    const chatClose = document.getElementById('chat-close');
    const chatSend = document.getElementById('chat-send');
    const chatInput = document.getElementById('chat-input');
    const chatWindow = document.getElementById('chat-window');

    if (chatToggle) {
        chatToggle.addEventListener('click', () => {
            state.isChatOpen = !state.isChatOpen;
            chatWindow.classList.toggle('hidden');
            chatToggle.querySelector('.notification-dot').style.display = 'none';
        });
    }

    if (chatClose) {
        chatClose.addEventListener('click', () => {
            state.isChatOpen = false;
            chatWindow.classList.add('hidden');
        });
    }

    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
}

// --- Chat Logic ---

async function sendMessage() {
    const input = document.getElementById('chat-input');
    const messageText = input.value.trim();

    if (!messageText) return;

    // 1. Add user message to UI
    appendMessage(messageText, 'user');
    input.value = '';

    // 2. Prepare Payload
    const payload = {
        text: messageText,
        session_id: state.sessionId
    };

    try {
        // Show typing indicator (optional in simple implementation, skipped for brevity)

        // 3. Send to Webhook
        const response = await fetch(CONFIG.webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        // Note: Unless the webhook returns a direct response we can display, 
        // we might just confirm receipt or wait for a different mechanic.
        // For this demo, let's simulate an auto-reply if webhook doesn't return text.

        // If the webhook returns JSON with a 'text' field, display it.
        // Otherwise, just log success.
        const responseData = await response.json().catch(() => ({}));

        if (responseData && responseData.text) {
            appendMessage(responseData.text, 'system');
        } else {
            // Fallback generic reply only for demo purposes if webhook is silent
            // In production, you might not want this if the webhook triggers an email/whatsapp
            setTimeout(() => {
                appendMessage("Recebemos sua mensagem! Em breve um especialista entrará em contato.", 'system');
            }, 1000);
        }

    } catch (error) {
        console.error('Error sending message:', error);
        appendMessage("Desculpe, tivemos um problema de conexão. Tente pelo WhatsApp.", 'system');
    }
}

function appendMessage(text, sender) {
    const messagesContainer = document.getElementById('chat-messages');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);

    // Get current time
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    msgDiv.innerHTML = `
        <p>${text}</p>
        <span class="time">${timeString}</span>
    `;

    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// --- Form Handling ---

function handleFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const petName = document.getElementById('petName').value;

    alert(`Obrigado, ${name}! Recebemos seu pedido de agendamento para o ${petName}. Vamos entrar em contato pelo WhatsApp em breve.`);
    event.target.reset();
}
