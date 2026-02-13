/* 
    JSON.stringify() => Convert object to string
    JSON.parse() => convert string back to object

*/


//Getting important elements
const form = document.querySelector("form");
const taskInput = document.getElementById("task-input");
const todoList = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


//Remembers tasks. Save tasks to the browser
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


//Handling form 
form.addEventListener("submit", function(e) {
    e.preventDefault();//prevent refresh

    const text = taskInput.value.trim();
    if (text === "") return;//if empty, ignore

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    taskInput.value = "";
});


//Display tasks to the user
function renderTasks(){
    todoList.innerHTML = "";

 if(tasks.length === 0){
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
    }


    //Iterate and create <li> element
    tasks.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
        <span style="text-decoration:${task.completed ? "line-through": "none"}">
            ${task.text}
        </span>
        <button class="btn-complete" onclick="toggleTask(${task.id})"><i class="fa-solid fa-check"></i></button>
<button class="btn-delete" onclick="deleteTask(${task.id})"><i class="fa-solid fa-trash"></i></button>
        `;

        todoList.appendChild(li);//add to <li>
    });
}

//checks if the state is complete or incomplete then toggle back and forth
function toggleTask(id){
    tasks = tasks.map(task =>{
        if (task.id === id){
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks();
    renderTasks();
}

//remove/delete tasks
function deleteTask(id){
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

//Display results/tasks
renderTasks();
