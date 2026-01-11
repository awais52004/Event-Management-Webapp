const eventList = document.getElementById("event-list");
const form = document.getElementById("event-form");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("search");

let events = [
    {
        name: "Web Development Workshop",
        date: "2024-01-10",
        description: "Learn HTML, CSS, and JavaScript."
    },
    {
        name: "AI Conference",
        date: "2025-03-15",
        description: "Latest trends in Artificial Intelligence."
    }
];

document.getElementById("year").innerText = new Date().getFullYear();

function renderEvents(filteredEvents = events) {
    eventList.innerHTML = "";

    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredEvents.forEach((event, index) => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        const today = new Date().toISOString().split("T")[0];
        if (event.date < today) {
            card.classList.add("past");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button onclick="deleteEvent(${index})">Delete</button>
        `;

        eventList.appendChild(card);
    });
}

function deleteEvent(index) {
    events.splice(index, 1);
    renderEvents();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("event-name").value;
    const date = document.getElementById("event-date").value;
    const description = document.getElementById("event-description").value;

    if (!name || !date || !description) {
        warning.innerText = "All fields are required!";
        return;
    }

    warning.innerText = "";

    events.push({ name, date, description });
    form.reset();
    renderEvents();
});

searchInput.addEventListener("input", function() {
    const query = searchInput.value.toLowerCase();

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(query) ||
        event.date.includes(query)
    );

    renderEvents(filtered);
});

renderEvents();
