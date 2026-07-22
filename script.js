// ===============================
// Pastel Notes App
// ===============================

// DOM Elements
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");
const clearAllBtn = document.getElementById("clearAll");

// Load notes from Local Storage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Generate Unique ID
function generateID() {
    return Date.now();
}

// Save Notes
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// ===============================
// Add Note
// ===============================
addBtn.addEventListener("click", () => {

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (title === "" || content === "") {
        alert("Please enter both title and note.");
        return;
    }

    const note = {
        id: generateID(),
        title,
        content,
        pinned: false,
        created: new Date().toLocaleString()
    };

    notes.unshift(note);

    saveNotes();
    displayNotes();

    titleInput.value = "";
    contentInput.value = "";

});

// ===============================
// Display Notes
// ===============================
function displayNotes() {

    notesContainer.innerHTML = "";

    if (notes.length === 0) {

        notesContainer.innerHTML = `
        <div class="empty">
            <h2>🌸 No Notes Yet</h2>
            <p>Create your first note.</p>
        </div>
        `;

        return;
    }

    // Show pinned notes first
    notes.sort((a, b) => b.pinned - a.pinned);

    notes.forEach(note => {

        const card = document.createElement("div");

        card.className = "note";

        card.innerHTML = `
            ${note.pinned ? '<div class="ribbon">PINNED</div>' : ''}

            <h3>${note.title}</h3>

            <p>${note.content}</p>

            <small>${note.created}</small>

            <div class="actions">

                <button onclick="pinNote(${note.id})">
                    📌
                </button>

                <button onclick="editNote(${note.id})">
                    ✏️
                </button>

                <button onclick="deleteNote(${note.id})">
                    🗑️
                </button>

            </div>
        `;

        notesContainer.appendChild(card);

    });

}

// ===============================
// Delete Note
// ===============================
function deleteNote(id) {

    if (!confirm("Delete this note?")) return;

    notes = notes.filter(note => note.id !== id);

    saveNotes();

    displayNotes();

}

// ===============================
// Edit Note
// ===============================
function editNote(id) {

    const note = notes.find(note => note.id === id);

    if (!note) return;

    const newTitle = prompt("Edit Title", note.title);

    if (newTitle === null) return;

    const newContent = prompt("Edit Note", note.content);

    if (newContent === null) return;

    note.title = newTitle.trim();
    note.content = newContent.trim();

    saveNotes();

    displayNotes();

}

// ===============================
// Pin / Unpin
// ===============================
function pinNote(id) {

    const note = notes.find(note => note.id === id);

    if (!note) return;

    note.pinned = !note.pinned;

    saveNotes();

    displayNotes();

}

// ===============================
// Clear All Notes
// ===============================
clearAllBtn.addEventListener("click", (e) => {

    e.preventDefault();

    if (!confirm("Delete all notes?")) return;

    notes = [];

    saveNotes();

    displayNotes();

});

// ===============================
// Initial Load
// ===============================
displayNotes();