console.log("JS connected!");

const myProjects = [
    { id: 1, title: "Моє портфоліо", tech: "HTML/CSS" },
    { id: 2, title: "AlgoBot", tech: "Python" },
    { id: 3, title: "Веброзробка", tech: "HTML/CSS/JavaScript" }
];

// Перевірка даних у консолі
console.log(myProjects[0]);
console.log(myProjects[0].title);
// Знаходимо список на сторінці
const list = document.querySelector('#projects-list');

if (list) {
    myProjects.forEach(project => {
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