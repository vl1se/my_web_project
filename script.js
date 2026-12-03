console.log("JS connected!");

const projects = [
    { id: 1, title: "Сайт-візитка", tech: "HTML/CSS" },
    { id: 2, title: "Todo App", tech: "JavaScript" },
    { id: 3, title: "Портфоліо", tech: "HTML/CSS/JS" }
];
// Функція створення HTML-картки проєкту
function createProjectCard(project) {
    return `
        <article class="project-card">
            <h3>${project.title}</h3>
            <p>${project.tech}</p>
        </article>
    `;
}
console.log(createProjectCard(projects[0]));

// Перевірка даних у консолі
console.log(projects[0]);
console.log(projects[0].title);
// Знаходимо список на сторінці
const list = document.querySelector('#projects-list');
// Знаходимо контейнер для карток
const container = document.querySelector('#projects-container');
// Знаходимо поле пошуку
const searchInput = document.querySelector('#search-input');
// Функція відображення проєктів
function renderProjects(list) {
    if (!container) return;

    container.innerHTML = '';

    list.forEach(project => {
        container.innerHTML += createProjectCard(project);
    });
}
// Пошук проєктів
if (searchInput) {
    searchInput.addEventListener('input', () => {
        const value = searchInput.value.trim().toLowerCase();

        const filtered = projects.filter(project =>
            project.title.toLowerCase().includes(value)
        );

        renderProjects(filtered);
    });
}
// Функція відображення проєктів через map()
function renderProjects(list) {
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = '<p class="empty">Нічого не знайдено</p>';
        return;
    }

    container.innerHTML = list
        .map(project => createProjectCard(project))
        .join('');
}
renderProjects(projects);
if (list) {
    projects.forEach(project => {
        const li = document.createElement('li');

        li.textContent = project.title + " (" + project.tech + ")";

        list.appendChild(li);
    });
}
// Перемикач теми
const themeBtn = document.querySelector('#theme-toggle');
const bodyElement = document.body;

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        bodyElement.classList.toggle('dark-theme');
    });
}
// Модальне вікно
const openBtn = document.querySelector('#open-modal');
const closeBtn = document.querySelector('#close-modal');
const modal = document.querySelector('#modal');

if (openBtn && closeBtn && modal) {
    // Відкриття вікна
    openBtn.addEventListener('click', () => {
        modal.classList.add('is-open');
    });

    // Закриття вікна
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('is-open');
    });

    // Закриття клавішею Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            modal.classList.remove('is-open');
        }
    });
}
// Валідація контактної форми
const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#user-name');

if (form && nameInput) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (nameInput.value.trim().length < 2) {
            alert("Ім'я має містити щонайменше 2 символи");
        } else {
            alert("Форму відправлено!");
        }
    });
}