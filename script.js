const url = "https://jsonplaceholder.typicode.com/todos";
const loadingElement = document.querySelector('#loading');
const tasksListContainer = document.querySelector('#tasks-list-contaier')

const urlSearchParams = new URLSearchParams(window.location.search);
const ToDoId = urlSearchParams.get("id");


async function getAllToDo() {
    if(!tasksListContainer) return;

    const response = await fetch(url);
    const data = await response.json();
    // console.log(data);

    loadingElement.classList.add('hide');
    const ul = document.querySelector("#task-list");

    data.map(async (toDo) => {
        const responseUser = await fetch (`https://jsonplaceholder.typicode.com/todos/${toDo.userId}`);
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

function createTask(taskText) {
    const template = document.querySelector(".template");
    const newTask = template.cloneNode(true);

    newTask.querySelector('.task-title').textContent = taskText;

    newTask.classList.remove('template');
    newTask.classList.remove('hide');

    ul.appendChild(newTask);
}
addBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const inputValue = input.value;
        if(input === "") return;
        createTask(inputValue);
        input.value = "";
    })

getAllToDo();