// Données des IA
const aiData = [
    {
        name: 'ChatGPT',
        category: 'texte',
        description: 'Assistant conversationnel avancé par OpenAI, capable de générer du texte, répondre aux questions et aider dans diverses tâches.',
        features: ['Conversation', 'Rédaction', 'Analyse'],
        icon: 'bi-chat-dots-fill',
        gradient: 'bg-gradient-green',
        badge: 'bg-success',
        badgeText: 'Texte',
        url: 'https://chat.openai.com'
    },
    {
        name: 'DALL-E 3',
        category: 'image',
        description: 'Générateur d\'images par IA d\'OpenAI, créant des visuels uniques à partir de descriptions textuelles.',
        features: ['Création', 'Art', 'Design'],
        icon: 'bi-image-fill',
        gradient: 'bg-gradient-purple',
        badge: 'bg-purple',
        badgeText: 'Image',
        url: 'https://openai.com/dall-e-3'
    },
    {
        name: 'Midjourney',
        category: 'image',
        description: 'IA de génération d\'images artistiques de haute qualité, populaire pour son style unique et ses rendus impressionnants.',
        features: ['Art', 'Créativité', 'HD'],
        icon: 'bi-palette-fill',
        gradient: 'bg-gradient-blue',
        badge: 'bg-primary',
        badgeText: 'Image',
        url: 'https://www.midjourney.com'
    },
    {
        name: 'Claude',
        category: 'texte',
        description: 'Assistant IA d\'Anthropic, conçu pour être utile, inoffensif et honnête dans ses interactions.',
        features: ['Conversation', 'Analyse', 'Éthique'],
        icon: 'bi-robot',
        gradient: 'bg-gradient-orange',
        badge: 'bg-warning',
        badgeText: 'Texte',
        url: 'https://claude.ai'
    },
    {
        name: 'GitHub Copilot',
        category: 'code',
        description: 'Assistant de programmation IA qui suggère du code et des fonctions entières en temps réel.',
        features: ['Programmation', 'Autocomplétion', 'Dev'],
        icon: 'bi-code-slash',
        gradient: 'bg-gradient-dark',
        badge: 'bg-dark',
        badgeText: 'Code',
        url: 'https://github.com/features/copilot'
    },
    {
        name: 'Stable Diffusion',
        category: 'image',
        description: 'Modèle open-source de génération d\'images, offrant flexibilité et contrôle créatif.',
        features: ['Open Source', 'Personnalisable', 'Art'],
        icon: 'bi-stars',
        gradient: 'bg-gradient-pink',
        badge: 'bg-danger',
        badgeText: 'Image',
        url: 'https://stability.ai'
    },
    {
        name: 'ElevenLabs',
        category: 'audio',
        description: 'Synthèse vocale IA ultra-réaliste avec clonage de voix et génération de parole naturelle.',
        features: ['Voix', 'TTS', 'Clonage'],
        icon: 'bi-mic-fill',
        gradient: 'bg-gradient-teal',
        badge: 'bg-info',
        badgeText: 'Audio',
        url: 'https://elevenlabs.io'
    },
    {
        name: 'Runway',
        category: 'video',
        description: 'Suite d\'outils IA pour la création et l\'édition vidéo, incluant la génération de vidéos à partir de texte.',
        features: ['Vidéo', 'Édition', 'Effets'],
        icon: 'bi-camera-video-fill',
        gradient: 'bg-gradient-red',
        badge: 'bg-danger',
        badgeText: 'Vidéo',
        url: 'https://runwayml.com'
    },
    {
        name: 'Google Gemini',
        category: 'texte',
        description: 'Modèle multimodal de Google, capable de comprendre et générer du texte, des images et plus encore.',
        features: ['Multimodal', 'Recherche', 'Google'],
        icon: 'bi-google',
        gradient: 'bg-gradient-google',
        badge: 'bg-info',
        badgeText: 'Texte',
        url: 'https://gemini.google.com'
    },
    {
        name: 'Whisper',
        category: 'audio',
        description: 'Système de reconnaissance vocale automatique d\'OpenAI, précis et multilingue.',
        features: ['Transcription', 'Multilingue', 'STT'],
        icon: 'bi-soundwave',
        gradient: 'bg-gradient-cyan',
        badge: 'bg-cyan',
        badgeText: 'Audio',
        url: 'https://openai.com/research/whisper'
    },
    {
        name: 'Sora',
        category: 'video',
        description: 'Modèle d\'OpenAI pour générer des vidéos réalistes et imaginatives à partir de descriptions textuelles.',
        features: ['Génération', 'Réaliste', 'Créatif'],
        icon: 'bi-film',
        gradient: 'bg-gradient-violet',
        badge: 'bg-purple',
        badgeText: 'Vidéo',
        url: 'https://openai.com/sora'
    },
    {
        name: 'Perplexity AI',
        category: 'texte',
        description: 'Moteur de recherche conversationnel alimenté par l\'IA, fournissant des réponses précises avec sources.',
        features: ['Recherche', 'Sources', 'Précis'],
        icon: 'bi-search',
        gradient: 'bg-gradient-indigo',
        badge: 'bg-primary',
        badgeText: 'Texte',
        url: 'https://www.perplexity.ai'
    },
    {
        name: 'Jasper AI',
        category: 'texte',
        description: 'Assistant d\'écriture IA pour créer du contenu marketing, des articles de blog et du copywriting.',
        features: ['Marketing', 'Contenu', 'SEO'],
        icon: 'bi-pencil-square',
        gradient: 'bg-gradient-purple',
        badge: 'bg-success',
        badgeText: 'Texte',
        url: 'https://www.jasper.ai'
    },
    {
        name: 'Synthesia',
        category: 'video',
        description: 'Création de vidéos avec avatars IA, idéal pour les présentations et le contenu éducatif.',
        features: ['Avatars', 'Présentation', 'Formation'],
        icon: 'bi-person-video3',
        gradient: 'bg-gradient-blue',
        badge: 'bg-primary',
        badgeText: 'Vidéo',
        url: 'https://www.synthesia.io'
    },
    {
        name: 'Tabnine',
        category: 'code',
        description: 'Assistant de code IA qui prédit et complète votre code dans plusieurs langages de programmation.',
        features: ['Autocomplétion', 'Multi-langages', 'Privé'],
        icon: 'bi-terminal',
        gradient: 'bg-gradient-green',
        badge: 'bg-success',
        badgeText: 'Code',
        url: 'https://www.tabnine.com'
    },
    {
        name: 'Murf AI',
        category: 'audio',
        description: 'Générateur de voix off IA avec des voix naturelles dans plusieurs langues et accents.',
        features: ['Voix-off', 'Naturel', 'Multi-langues'],
        icon: 'bi-megaphone-fill',
        gradient: 'bg-gradient-orange',
        badge: 'bg-warning',
        badgeText: 'Audio',
        url: 'https://murf.ai'
    },
    {
        name: 'Canva AI',
        category: 'image',
        description: 'Outils de design IA intégrés dans Canva pour créer des visuels professionnels facilement.',
        features: ['Design', 'Templates', 'Facile'],
        icon: 'bi-brush-fill',
        gradient: 'bg-gradient-pink',
        badge: 'bg-danger',
        badgeText: 'Image',
        url: 'https://www.canva.com'
    },
    {
        name: 'Replit Ghostwriter',
        category: 'code',
        description: 'Assistant de codage IA intégré à Replit pour écrire, déboguer et expliquer du code.',
        features: ['Codage', 'Débogage', 'Explication'],
        icon: 'bi-braces',
        gradient: 'bg-gradient-indigo',
        badge: 'bg-primary',
        badgeText: 'Code',
        url: 'https://replit.com/site/ghostwriter'
    }
];

// Fonction pour créer une carte IA
function createAICard(ai) {
    return `
        <div class="col-md-6 col-lg-4 ai-item" data-category="${ai.category}">
            <div class="ai-card">
                <div class="ai-card-header">
                    <div class="ai-logo ${ai.gradient}">
                        <i class="bi ${ai.icon}"></i>
                    </div>
                    <span class="badge ${ai.badge}">${ai.badgeText}</span>
                </div>
                <h4 class="mt-3 mb-2">${ai.name}</h4>
                <p class="text-white-50 mb-3">${ai.description}</p>
                <div class="ai-features mb-3">
                    ${ai.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
                <a href="${ai.url}" target="_blank" class="btn btn-outline-light btn-sm w-100">
                    <i class="bi bi-box-arrow-up-right me-2"></i>Visiter
                </a>
            </div>
        </div>
    `;
}

// Charger les cartes IA
function loadAICards() {
    const aiGrid = document.getElementById('ai-grid');
    aiGrid.innerHTML = aiData.map(ai => createAICard(ai)).join('');
}

// Système de filtrage
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const aiItems = document.querySelectorAll('.ai-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            aiItems.forEach(item => {
                if (filter === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 10);
                } else {
                    const category = item.getAttribute('data-category');
                    if (category === filter) {
                        item.style.display = 'block';
                        setTimeout(() => item.style.opacity = '1', 10);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => item.style.display = 'none', 300);
                    }
                }
            });
        });
    });
}

// Smooth scroll pour les liens de navigation
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Effet de transparence sur la navbar au scroll
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        }
    });
}

// Animation au scroll pour les cartes
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer toutes les cartes
    document.querySelectorAll('.advantage-card, .disadvantage-card, .ai-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    loadAICards();
    setupFilters();
    setupSmoothScroll();
    setupNavbarScroll();
    
    // Petit délai pour les animations au scroll
    setTimeout(() => {
        setupScrollAnimations();
    }, 100);
});

// Effet de particules sur le hero (optionnel)
function createParticles() {
    const hero = document.querySelector('.hero-section');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 5}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        hero.appendChild(particle);
    }
}

// Ajouter l'animation float pour les particules
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0) translateX(0);
        }
        25% {
            transform: translateY(-20px) translateX(10px);
        }
        50% {
            transform: translateY(-40px) translateX(-10px);
        }
        75% {
            transform: translateY(-20px) translateX(10px);
        }
    }
`;
document.head.appendChild(style);

// Créer les particules (décommenter si désiré)
// createParticles();