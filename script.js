// Funcionalidades JavaScript

// Array com os dados da galeria. Cada objeto gera automaticamente um cartão.
const galeriaDados = [
    {
        titulo: 'Pátio Principal',
        categoria: 'Exteriores',
        descricao: 'Momento de descoberta e convívio no espaço exterior da escola.',
        imagem: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
        local: 'Pátio da Escola'
    },
    {
        titulo: 'Sala de Aula',
        categoria: 'Interiores',
        descricao: 'Ambiente acolhedor preparado para atividades de aprendizagem.',
        imagem: 'https://images.unsplash.com/photo-1427504494785-cdanbb5d69b5?w=400&h=300&fit=crop',
        local: 'Sala 12'
    },
    {
        titulo: 'Foto de Grupo',
        categoria: 'Grupo',
        descricao: 'Registro do grupo completo durante a visita de estudo.',
        imagem: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=300&fit=crop',
        local: 'Entrada Principal'
    },
    {
        titulo: 'Jardim do Centro',
        categoria: 'Exteriores',
        descricao: 'Observação das plantas e do ambiente natural do espaço.',
        imagem: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop',
        local: 'Jardim Educativo'
    },
    {
        titulo: 'Biblioteca',
        categoria: 'Interiores',
        descricao: 'Espaço de pesquisa, leitura e partilha de conhecimento.',
        imagem: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=300&fit=crop',
        local: 'Biblioteca Escolar'
    },
    {
        titulo: 'Atividade em Equipa',
        categoria: 'Grupo',
        descricao: 'Colaboração entre alunos na realização das tarefas propostas.',
        imagem: 'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=400&h=300&fit=crop',
        local: 'Auditório'
    },
    {
        titulo: 'Laboratório de Ciências',
        categoria: 'Interiores',
        descricao: 'Experimentação prática com materiais e observações científicas.',
        imagem: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=300&fit=crop',
        local: 'Laboratório 3'
    },
    {
        titulo: 'Passeio no Parque',
        categoria: 'Exteriores',
        descricao: 'Exploração do entorno natural em busca de novas aprendizagens.',
        imagem: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400&h=300&fit=crop',
        local: 'Parque Municipal'
    }
];

// Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// Atualizar link ativo ao fazer scroll
window.addEventListener('scroll', () => {
    let current = '';

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Criação dinâmica da galeria
const galeriaGrid = document.getElementById('galeriaGrid');

function criarCardGaleria(item) {
    const card = document.createElement('article');
    card.className = 'galeria-card';

    card.innerHTML = `
        <img src="${item.imagem}" alt="${item.titulo}">
        <div class="galeria-card-content">
            <span class="galeria-card-category">${item.categoria}</span>
            <h3 class="galeria-card-title">${item.titulo}</h3>
            <p class="galeria-card-description">${item.descricao}</p>
            <p class="galeria-card-local">📍 ${item.local}</p>
            <button class="galeria-card-btn">Ver mais</button>
        </div>
    `;

    return card;
}

function renderizarGaleria() {
    if (!galeriaGrid) {
        return;
    }

    galeriaGrid.innerHTML = '';
    galeriaDados.forEach(item => {
        galeriaGrid.appendChild(criarCardGaleria(item));
    });
}

// Formulário de Contacto
const contactoForm = document.getElementById('contactoForm');

if (contactoForm) {
    contactoForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = contactoForm.querySelectorAll('input, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (input.value.trim() === '') {
                isValid = false;
                input.style.borderColor = 'red';
            } else {
                input.style.borderColor = '#ddd';
            }
        });

        if (isValid) {
            alert('Obrigado pela sua mensagem! Entraremos em contacto em breve.');
            contactoForm.reset();
            inputs.forEach(input => {
                input.style.borderColor = '#ddd';
            });
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
}

// Adicionar animação ao carregar a página
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Efeito de hover nos cards
const highlightCards = document.querySelectorAll('.highlight-card');

highlightCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.animation = 'slideInUp 0.3s ease';
    });
});

// Lazy loading simulado para imagens
const images = document.querySelectorAll('.galeria-card img');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '1';
            observer.unobserve(img);
        }
    });
});

function observarImagens() {
    const imagesToObserve = document.querySelectorAll('.galeria-card img');

    imagesToObserve.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        imageObserver.observe(img);
    });
}

renderizarGaleria();
observarImagens();

console.log('Galeria dinâmica carregada com sucesso!');
