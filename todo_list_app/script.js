// ==============================
// Select Elements
// ==============================

const taskInput = document.getElementById("taskInput");
const description = document.getElementById("description");
const category = document.getElementById("category");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");

const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTask = document.getElementById("totalTask");
const completedTask = document.getElementById("completedTask");
const pendingTask = document.getElementById("pendingTask");
const progress = document.getElementById("progress");

const clock = document.getElementById("clock");
const date = document.getElementById("date");


// ==============================
// Task Array
// ==============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ==============================
// Clock
// ==============================

function updateClock(){

    let now = new Date();

    clock.innerHTML =
    now.toLocaleTimeString();

    date.innerHTML =
    now.toDateString();

}

updateClock();

setInterval(updateClock,1000);


// ==============================
// Greeting
// ==============================

function greeting(){

    let hour = new Date().getHours();

    let title = document.querySelector("header h1");


    if(hour < 12){

        title.innerHTML =
        "🌞 Good Morning";

    }

    else if(hour < 17){

        title.innerHTML =
        "☀️ Good Afternoon";

    }

    else if(hour < 20){

        title.innerHTML =
        "🌇 Good Evening";

    }

    else{

        title.innerHTML =
        "🌙 Good Night";

    }

}

greeting();


// ==============================
// Add Task
// ==============================

addBtn.addEventListener(
"click",
addTask
);


function addTask(){

    let title = taskInput.value.trim();


    if(title===""){

        alert("Enter task name");

        return;

    }


    let task = {

        id: Date.now(),

        title:title,

        description:description.value,

        category:category.value,

        priority:priority.value,

        dueDate:dueDate.value,

        completed:false

    };


    tasks.push(task);


    saveTasks();

    renderTasks();


    clearInputs();

}



// ==============================
// Display Tasks
// ==============================

function renderTasks(){

    taskList.innerHTML="";


    tasks.forEach(task=>{


        let div=document.createElement("div");

        div.className="task";


        if(task.completed){

            div.classList.add("done");

        }



        div.innerHTML=`

        <div class="task-info">

        <h3>${task.title}</h3>

        <p>${task.description}</p>

        <p>
        📂 ${task.category}
        </p>

        <p>
        ⭐ ${task.priority}
        </p>

        <p>
        📅 ${task.dueDate || "No date"}
        </p>


        </div>


        <div class="task-buttons">


        <button class="complete"
        onclick="completeTask(${task.id})">

        ✔

        </button>


        <button class="delete"
        onclick="deleteTask(${task.id})">

        🗑

        </button>


        </div>


        `;


        taskList.appendChild(div);


    });


    updateStats();

}


// ==============================
// Complete Task
// ==============================

function completeTask(id){


    tasks =
    tasks.map(task=>{


        if(task.id===id){

            task.completed =
            !task.completed;

        }


        return task;


    });



    saveTasks();

    renderTasks();


}



// ==============================
// Delete Task
// ==============================

function deleteTask(id){


    tasks =
    tasks.filter(task=>
    task.id!==id);



    saveTasks();

    renderTasks();


}



// ==============================
// Statistics
// ==============================

function updateStats(){


    let total =
    tasks.length;


    let completed =
    tasks.filter(
    task=>task.completed
    ).length;


    let pending =
    total-completed;



    totalTask.innerHTML=total;

    completedTask.innerHTML=completed;

    pendingTask.innerHTML=pending;



    let percent =
    total===0?
    0:
    Math.round(
    (completed/total)*100
    );


    progress.innerHTML=
    percent+"%";


}



// ==============================
// Save Data
// ==============================

function saveTasks(){

    localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
    );

}



// ==============================
// Clear Input
// ==============================

function clearInputs(){

    taskInput.value="";

    description.value="";

    dueDate.value="";

}



// ==============================
// Load Data
// ==============================

renderTasks();