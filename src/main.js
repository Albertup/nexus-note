const { invoke } = window.__TAURI__.core;

let editor;
let statusMessage;

window.addEventListener("DOMContentLoaded", () => {
  editor = document.getElementById("note-editor");
  statusMessage = document.getElementById("status-message");

  const saveBtn = document.getElementById("save-btn");
  const clearBtn = document.getElementById("clear-btn");

  saveBtn.addEventListener("click", saveNote);

  clearBtn.addEventListener("click", () => {
    editor.value = "";
    showStatus("Nota limpiada.");
  });
});

async function saveNote() {
  const content = editor.value;
  if (!content.trim()) {
    showStatus("La nota está vacía.");
    return;
  }

  showStatus("⚡ Enviando a Rust para escritura segura...");

  try {
    const response = await invoke("save_note", { content: content });
    statusMessage.style.color = "#58a6ff";
    showStatus(response);
  } catch (error) {
    statusMessage.style.color = "#ff7b72";
    showStatus(error);
  }
}

function showStatus(msg) {
  statusMessage.textContent = msg;
}
