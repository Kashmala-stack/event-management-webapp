// Initial Mock Array of Data
let events = [
    {
        id: 1,
        name: "Web Tech Bootcamp",
        date: "2026-07-15",
        description: "An intensive frontend bootcamp covering HTML, CSS Grid, and dynamic DOM states."
    },
    {
        id: 2,
        name: "Retro Gaming Exhibition",
        date: "2026-02-10",
        description: "A throwback look at classic console systems. This historic date will demonstrate the automated gray-out element mechanism."
    },
    {
        id: 3,
        name: "AI & Innovation Summit",
        date: "2026-11-05",
        description: "Exploring state-of-the-art software systems engineering paradigms and adaptive AI frameworks."
    }
];

// DOM Element Targets
const eventForm = document.getElementById('eventForm');
const eventList = document.getElementById('eventList');
const searchBar = document.getElementById('searchBar');
const warningMessage = document.getElementById('warningMessage');

// Run rendering script when document finishes parsing
document.addEventListener('DOMContentLoaded', () => {
    renderEvents(events);
});

// Render Function matching filtered or array states
function renderEvents(eventsToDisplay) {
    eventList.innerHTML = '';

    if (eventsToDisplay.length === 0) {
        eventList.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #6b7280;">No events found match parameters.</p>`;
        return;
    }

    // Get current date string representation (YYYY-MM-DD format) safely using local zone values
    const todayStr = new Date().toISOString().split('T')[0];

    eventsToDisplay.forEach(event => {
        const card = document.createElement('div');
        card.classList.add('event-card');

        // Check if event belongs to historical timeline
        if (event.date < todayStr) {
            card.classList.add('past-event');
        }

        card.innerHTML = `
            <div>
                <h3>${escapeHTML(event.name)}</h3>
                <div class="event-date">📅 ${event.date}</div>
                <p class="event-desc">${escapeHTML(event.description)}</p>
            </div>
            <button class="delete-btn" onclick="deleteEvent(${event.id})">Delete Event</button>
        `;
        eventList.appendChild(card);
    });
}

// Form Interception Logic to Capture, Validate, Sort, and Add Entries
eventForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('eventName').value.trim();
    const dateInput = document.getElementById('eventDate').value;
    const descInput = document.getElementById('eventDescription').value.trim();

    // Field Check Rules
    if (!nameInput || !dateInput || !descInput) {
        warningMessage.textContent = "⚠️ Error: All layout fields are strictly required before continuing.";
        warningMessage.style.display = "block";
        return;
    }

    // Pass and Clean warning error flag
    warningMessage.style.display = "none";

    const newEvent = {
        id: Date.now(), // Generate reliable unique ID token mapping
        name: nameInput,
        date: dateInput,
        description: descInput
    };

    events.push(newEvent);
    
    // Auto Sorting Routine (Ascending sequence based on date strings evaluation)
    events.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Clear Inputs cleanly
    eventForm.reset();

    // Update Visual State
    applyFilterAndRender();
});

// Remove entry via mapping targeting structural array indices
function deleteEvent(id) {
    events = events.filter(event => event.id !== id);
    applyFilterAndRender();
}

// Live Input Event listener mapping search sequences dynamically
searchBar.addEventListener('input', applyFilterAndRender);

function applyFilterAndRender() {
    const query = searchBar.value.toLowerCase().trim();
    const filtered = events.filter(event => {
        return event.name.toLowerCase().includes(query) || event.date.includes(query);
    });
    renderEvents(filtered);
}

// Helper utility preventing injection vulnerabilities (XSS clean)
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}