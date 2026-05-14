const url = "https://jsonplaceholder.typicode.com/todos";
const loadingElement = document.querySelector('#loading');
const tasksListContainer = document.querySelector('#tasks-list-contaier')

const urlSearchParams = new URLSearchParams(window.location.search);
const ToDoId = urlSearchParams.get("id");
let tasks = [];

async function getAllToDo() {
    if(!tasksListContainer) return;

    let firstTasks = [];

    try {
        const response = await fetch(url);
        const data = await response.json();
        firstTasks = data.slice(0, 10);
    } catch (error) {
        console.log(error);
    }

    loadingElement.classList.add('hide');

    const ul = document.querySelector("#task-list");

    firstTasks.forEach(async (toDo) => {
        const responseUser = await fetch (`https://jsonplaceholder.typicode.com/users/${toDo.userId}`);
        const userData = await responseUser.json();
        console.log(userData);

        const template = document.querySelector(".template");
        const newTask = template.cloneNode(true);

        newTask.querySelector(".task-title").textContent = toDo.title;

        newTask.classList.remove("template");
        newTask.classList.remove("hide");

        ul.appendChild(newTask);
    });
}

const addBtn = document.querySelector('#addbtn');
const input = document.querySelector('#task-title');
const ul = document.querySelector('#task-list');

function renderTask(task) {
    const template = document.querySelector(".template");
    const newTask = template.cloneNode(true);

    newTask.querySelector('.task-title').textContent = task.title;

    newTask.classList.remove('template');
    newTask.classList.remove('hide');

    ul.appendChild(newTask);
}
addBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const inputValue = input.value;
        if(inputValue === "") return;
        createTask(inputValue);
        input.value = "";
    });

function createTask(taskText) {
    const task = {
        title: taskText,
        done: false
    }

    tasks.push(task);
    saveTasks();
    renderTask(task);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(params) {
    const tasksStorage = localStorage.getItem("tasks");

    if(tasksStorage){
        tasks = JSON.parse(tasksStorage);

        tasks.forEach(task => {
            renderTask(task);
        });
    }
}

const contadorConcluidas = document.querySelector('#concluidas');
const contadorPendentes = document.querySelector('#pendentes');
let contadorC = 0;

async function completeTask() {
    const response = await fetch(url);
    const data = await response.json();
    let contadorP = 10;
    console.log("contadorP");
    console.log(contadorP);

    ul.addEventListener('click', e => {
    if(e.target.classList.contains("done-btn")){
        const task = e.target.closest(".task-box");
        const isDone = task.classList.toggle("done");

        if(isDone){
            contadorC += 1;
        }else{
            contadorC -= 1;
        }

        if(!isDone){
            contadorP += 1;
        }else{
            contadorP -= 1;
        }

        contadorConcluidas.textContent = contadorC;
        contadorPendentes.textContent = contadorP;

        }
    if(e.target.classList.contains("edit-btn")){
            const taskIten = e.target.closest(".task-box");
            const title = taskIten.querySelector(".task-title");

            let novaTask = prompt("Editar tarefa: ", title.textContent);
            if(novaTask && novaTask.trim() != ""){
                title.textContent = novaTask;
            }
        }
    if(e.target.classList.contains("remove-btn")){
            const confirmed = confirm("Deseja excluir essa tarefa?");
            const task = e.target.closest(".task-box");
            if(confirmed){
                if(task.classList.contains("done")){
                    contadorC -= 1;
                } else {
                    contadorP -= 1;
                }

                contadorConcluidas.textContent = contadorC;
                contadorPendentes.textContent = contadorP;
                task.remove();
            }
        }
});
}
completeTask();
loadTasks();
getAllToDo();