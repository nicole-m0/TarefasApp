const url = "https://jsonplaceholder.typicode.com/todos";
const loadingElement = document.querySelector('#loading');
const tasksListContainer = document.querySelector('#tasks-list-contaier')

const urlSearchParams = new URLSearchParams(window.location.search);
const ToDoId = urlSearchParams.get("id");


async function getAllToDo() {
    if(!tasksListContainer) return;

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    loadingElement.classList.add('hide');

    data.map(async (toDo) => {
        const responseUser = await fetch (`https://jsonplaceholder.typicode.com/todos/${toDo.userId}`);
        const userData = await responseUser.json();
        console.log(userData);
    })
}

getAllToDo();