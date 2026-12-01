document.addEventListener("DOMContentLoaded", () => {
    let taskTitle = document.getElementById("taskTitle");
    let taskDesc = document.getElementById("taskDesc");
    let addTaskBtn = document.getElementById("addTaskBtn");
    let taskList = document.getElementById("taskList");

    addTaskBtn.addEventListener("click", () => {
        let title = taskTitle.value;
        let desc = taskDesc.value;

        let taskItem = document.createElement("li");
        taskItem.classList.add("task-item");

        taskItem.innerHTML = `
        <div class="task-content">
        <h3 class="task-title">${title}</h3>
        <p class="task-description">${desc}</p>
    </div>
    <div>
        <button class="completeBtn" id="completed">✔</button>
        <button class="deleteBtn" id="delete">❌</button>
    </div>
        `

        taskList.appendChild(taskItem);

        if (title === "" || desc === "") {
            alert("Please fill both title and description");
            taskItem.remove();
        }

        taskTitle.value = "";
        taskDesc.value = "";

        let completeBtn = taskItem.querySelector("#completed");
        let deleteBtn = taskItem.querySelector("#delete");

        completeBtn.addEventListener("click", () => {
            taskItem.querySelector(".task-content").classList.toggle("completed");
        })

        deleteBtn.addEventListener("click", () => {
            taskItem.remove();
        })
    })
})