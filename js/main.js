const projects = [
    {
        title: "Tic Tac Toe",
        description: "Play the computer or a friend.",
        tags: ["HTML", "CSS", "JavaScript"],
        imageUrl: "./images/tic-tac-toe.jpg",
        liveUrl: "https://tictactoe-byarden.netlify.app/",
        codeUrl: "https://github.com/arden-codes/tic-tac-toe"
    },
    {
        title: "Quiz Game",
        description: "Test your knowledge with a customizable trivia quiz.",
        tags: ["HTML", "CSS", "JavaScript", "API"],
        imageUrl: "./images/quiz-game.jpg",
        liveUrl: "https://quizgame-byarden.netlify.app/",
        codeUrl: "https://github.com/arden-codes/quiz-game"
    },
    {
        title: "Todo List",
        description: "A minimal task app. Add, track, finish.",
        tags: ["Python", "Flask"],
        imageUrl: "./images/todo-list.jpg",
        liveUrl: "https://arden002.pythonanywhere.com/",
        codeUrl: "https://github.com/ramizhasan002/todo-list"
    },
    {
        title: "Weather CLI",
        description: "Live weather in your terminal.",
        tags: ["Python", "API"],
        imageUrl: "./images/weather-cli.jpg",
        liveUrl: "",
        codeUrl: "https://github.com/arden-codes/weather-cli"
    },

    {
        title: "This Portfolio",
        description: "Built from scratch. No frameworks.",
        tags: ["HTML", "CSS", "JavaScript"],
        imageUrl: "./images/profile-picture.jpg",
        liveUrl: "https://ardencodes.netlify.app/",
        codeUrl: "https://github.com/arden-codes/personal-portfolio-website"
    }
];

const themeToggle = document.querySelector("#theme-toggle");
const htmlElement = document.documentElement;

const projectsContainer = document.querySelector('.projects-container');

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

const menuToggle = document.querySelector('.menu-toggle');

const nav = document.querySelector('header nav');


menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open');
    menuToggle.classList.toggle('is-active', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen);
});

// Close the menu when a nav link is tapped, so it doesn't stay open
// after the user has already navigated somewhere.
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-open');
        menuToggle.classList.remove('is-active');
        menuToggle.setAttribute('aria-expanded', false);
    });
});


// Each row is a button. Clicking it opens that project and closes the others.
const renderProjects = () => {
    projectsContainer.innerHTML = projects.map((project, index) => {
        const isOpen = index === 0; // the first project starts open

        const liveLink = project.liveUrl
            ? `<a href="${project.liveUrl}" target="_blank" rel="noopener">Live Demo</a>`
            : '';

        return `
        <li class="project${isOpen ? ' is-open' : ''}">
            <button class="project-head" id="project-head-${index}" aria-expanded="${isOpen}" aria-controls="project-panel-${index}">
                <span class="project-name">${project.title}</span>
                <span class="project-tags">${project.tags.join(', ')}</span>
                <span class="project-icon" aria-hidden="true"></span>
            </button>

            <div class="project-panel" id="project-panel-${index}" role="region" aria-labelledby="project-head-${index}"${isOpen ? '' : ' inert'}>
                <div class="project-panel-inner">
                    <img src="${project.imageUrl}" alt="Screenshot of the ${project.title} project" class="project-image" loading="lazy">

                    <div class="project-body">
                        <p>${project.description}</p>
                        <div class="project-links">
                            ${liveLink}
                            <a href="${project.codeUrl}" target="_blank" rel="noopener">View Code</a>
                        </div>
                    </div>
                </div>
            </div>
        </li>
        `;
    }).join('');
};

// open or close one project row. 'inert' stops keyboard focus
// from reaching the links inside a closed row.
const setProjectOpen = (item, open) => {
    item.classList.toggle('is-open', open);
    item.querySelector('.project-head').setAttribute('aria-expanded', open);
    item.querySelector('.project-panel').inert = !open;
};

// one click listener on the whole list.
projectsContainer.addEventListener('click', (event) => {
    const head = event.target.closest('.project-head');
    if (!head) return;

    const item = head.closest('.project');
    const shouldOpen = !item.classList.contains('is-open');

    projectsContainer.querySelectorAll('.project').forEach(other => setProjectOpen(other, false));
    setProjectOpen(item, shouldOpen);
});


// setTheme applies the theme and tells screen readers whether dark mode is on.
const setTheme = (theme) => {
    htmlElement.setAttribute('data-theme', theme);
    themeToggle.setAttribute('aria-checked', theme === 'dark');
};

themeToggle.addEventListener("click", () => {
    // Flip the current theme (a button has no .checked, so we read data-theme instead).
    const newTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);

    // Little pull animation: restart it every time the cord is clicked.
    themeToggle.classList.remove('is-pulled');
    void themeToggle.offsetWidth;
    themeToggle.classList.add('is-pulled');
});


// IIFE (Immediately Invoked Function Expression) 
// syntax: (() => {})() Read notes-JS to learn more 

(() => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme) {
        setTheme(savedTheme); // CHANGED: also updates the cord's state
    };

})();

document.addEventListener('DOMContentLoaded', () => {
    renderProjects();

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            // 1. Prevent the default form submission behavior (the page redirect).
            event.preventDefault();

            // 2. Collect the form data using the FormData API.
            const formData = new FormData(contactForm);
            const submitButton = contactForm.querySelector('button[type="submit"]');

            // Provide immediate user feedback: show a "sending" state.
            formStatus.innerHTML = 'Sending...';
            formStatus.className = 'info'; // You could add an .info style for this
            formStatus.style.display = 'block';
            formStatus.style.opacity = 1;
            submitButton.disabled = true;

            // 3. Use the fetch API to send the data.
            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    formStatus.innerHTML = "Thank you! Your message has been sent.";
                    formStatus.className = 'success';
                    contactForm.reset();
                } else {
                    response.json().then(data => {
                        if (Object.hasOwn(data, 'errors')) {
                            // This is a validation error from Formspree.
                            formStatus.innerHTML = data["errors"].map(error => error["message"]).join(", ");
                        } else {
                            // This is a generic server error.
                            formStatus.innerHTML = "Oops! Something went wrong. Please try again later.";
                        }
                        formStatus.className = 'error';
                    })
                }
            }).catch(error => {
                formStatus.innerHTML = "Oops! A network error occurred. Please check your connection and try again.";
                formStatus.className = 'error';
            }).finally(() => {
                submitButton.disabled = false;
            });
        }); // contactForm addEvent
    }; // contactForm


});
