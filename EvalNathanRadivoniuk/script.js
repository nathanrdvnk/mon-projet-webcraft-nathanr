const BASE_URL = 'https://gabistam.github.io/Demo_API/';
let allProjects = [];
let selectedTechs = new Set();

async function loadProjects() {
    try {
        const response = await fetch(BASE_URL + 'data/projects.json');
        if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);

        const data = await response.json();
        allProjects = data.projects;
        console.log('Projets:', allProjects);

        createTechFilters(allProjects);
        displayProjects(allProjects);

    } catch (error) {
        console.error('Erreur de chargement:', error);
    }
}

function createTechFilters(projects) {
    const techButtonsContainer = document.getElementById('tech-buttons');

    // Extraire toutes les tech
    const techSet = new Set();
    projects.forEach(project => {
        project.technologies.forEach(tech => techSet.add(tech));
    });

    // Créer un bouton par tech
    techButtonsContainer.innerHTML = '';
    techSet.forEach(tech => {
        const btn = document.createElement('button');
        btn.textContent = tech;
        btn.addEventListener('click', () => {
            if (selectedTechs.has(tech)) {
                selectedTechs.delete(tech);
                btn.classList.remove('active');
            } else {
                selectedTechs.add(tech);
                btn.classList.add('active');
            }
            filterProjectsByTechs();
        });
        techButtonsContainer.appendChild(btn);
    });

    // Bouton afficher
    document.getElementById('clear-filters').addEventListener('click', () => {
        selectedTechs.clear();
        [...techButtonsContainer.children].forEach(b => b.classList.remove('active'));
        displayProjects(allProjects);
    });
}

function filterProjectsByTechs() {
    if (selectedTechs.size === 0) {
        displayProjects(allProjects);
        return;
    }

    // Afficher les projets qui contiennent toutes les techs sélectionnées
    const filtered = allProjects.filter(project =>
        [...selectedTechs].every(tech => project.technologies.includes(tech))
    );

    displayProjects(filtered);
}

function displayProjects(projects) {
    const container = document.getElementById('grid1');
    container.innerHTML = '';

    projects.forEach(project => {
        container.innerHTML += `
            <div class="case1">
                ${project.image ? `<img src="${project.image}" alt="${project.title}" style="max-width:100%; max-height: 50%; border-radius: 8px;">` : ''}
                <h3>${project.title}</h3>
                <p>${project.client}</p>
                <p>${project.technologies.join(', ')}</p>
                <button class="voir-plus-btn" data-project-id="${project.id}" style="position: absolute; bottom: 5px; left: 0;">Voir plus</button>
            </div>
        `;
    });

    document.querySelectorAll('.voir-plus-btn').forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-project-id');
            openProjectModal(id);
        });
    });
}

function openProjectModal(projectId) {
    const project = allProjects.find(p => p.id == projectId);
    if (!project) return;

    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalClient').textContent = project.client;
    document.getElementById('modalTechs').textContent = project.technologies.join(', ');
    document.getElementById('modalDescription').textContent = project.description || 'Pas de description disponible.';
    document.getElementById('categories').textContent = project.categories;



    const modalImage = document.getElementById('modalImage');
    if (project.image) {
        modalImage.src = project.image;
        modalImage.alt = project.title;
        modalImage.style.display = 'block';
    } else {
        modalImage.style.display = 'none';
    }
    // Afficher la modale
    document.getElementById('projectModal').style.display = 'flex';
}
document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('projectModal').style.display = 'none';
});

document.getElementById('projectModal').addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') {
        document.getElementById('projectModal').style.display = 'none';
    }
});

window.addEventListener('DOMContentLoaded', loadProjects);


