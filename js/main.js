const services = [
    {
        name: "Consultoría Digital",
        desc: "Optimización de procesos tecnológicos"
    },
    {
        name: "Soluciones Multiexperiencia",
        desc: "Experiencias en múltiples plataformas"
    },
    {
        name: "Evolución de Ecosistemas",
        desc: "Transformación digital de empresas"
    },
    {
        name: "Low-Code",
        desc: "Desarrollo rápido de soluciones digitales"
    }
];

const serviceSelect = document.getElementById("service");

services.forEach(service => {
    const option = document.createElement("option");
    option.value = service.name;
    option.textContent = service.name;
    serviceSelect.appendChild(option);
});

const container = document.getElementById("services-container");

services.forEach(service => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h3>${service.name}</h3>
        <p>${service.desc}</p>
    `;

    container.appendChild(card);
});

const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    feedback.style.fontWeight = "bold";

    if (!name || !service || !message) {
        feedback.textContent = "❌ Completa todos los campos";
        feedback.style.color = "red";
        return;
    }

    console.log({ name, service, message });

    feedback.textContent = "✅ Mensaje enviado correctamente";
    feedback.style.color = "green";

    form.reset();
});

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeToggle.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});