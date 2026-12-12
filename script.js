// 1. Récupérer les éléments HTML dont JavaScript a besoin
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// 2. Créer une tâche et l'ajouter à la liste
function createTask(text) {
    const li = document.createElement("li");
    li.className = "task";

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = text;

    const doneButton = document.createElement("button");
    doneButton.className = "done-button";
    doneButton.textContent = "Terminée";

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Supprimer";

    li.appendChild(span);
    li.appendChild(doneButton);
    li.appendChild(deleteButton);
    taskList.appendChild(li);
}

// 3. Ajouter une tâche depuis le champ de saisie
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Veuillez saisir une tâche.");
        return;
    }

    createTask(text);
    taskInput.value = "";
    taskInput.focus();
}

// 4. Bouton « Ajouter » et touche Entrée
addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// 5. Terminer ou supprimer une tâche (fonctionne aussi pour les tâches ajoutées après)
taskList.addEventListener("click", function (event) {
    const task = event.target.closest(".task");
    if (!task) return;

    if (event.target.classList.contains("done-button")) {
        task.classList.toggle("completed");
    }

    if (event.target.classList.contains("delete-button")) {
        task.remove();
    }
});

console.log("ToDo App");