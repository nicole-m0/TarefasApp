// função que adiciona a tarefa
function addtask(){
    // titulo da tarefa
    const tasktitle = document.querySelector('#task-title').value;
    if(tasktitle){
        // clona template
        const template = document.querySelector(".template");
        const newtask = template.cloneNode(true);

        // adicionar titulo
        newtask.querySelector(".task-title").textContent = tasktitle;

        // remover as classes desnecessárias
        newtask.classList.remove("template");
        newtask.classList.remove("hide");

        // adidiona tarefa na lista
        const list = document.querySelector("#task-list");
        list.appendChild(newtask);

        // adicionar evento de remover tarefa
        const removeBtn = newtask.querySelector(".remove-btn").addEventListener("click", function(){
            removeTask(this);
        });

        // adicionar evento de editar tarefa
        const editBtn = newtask.querySelector(".edit-btn").addEventListener("click", function(){
            editTask(this);
        })

        // adicionar evento de completar tarefa
        const doneBtn = newtask.querySelector(".done-btn").addEventListener("click", function(){
            completeTask(this);
        });

        // limpar texto
        document.querySelector('#task-title').value = "";
    }
}

// função de remover tarefa
function removeTask(task){
    task.parentNode.remove(true);
}

// função de editar tarefa
function editTask(task){
    const taskItem = task.parentNode;
    const title = taskItem.querySelector(".task-title");

    if(taskItem.classList.contains("done")){
        alert("Somente as tarefas não concluídas podem ser editadas");
        return;
    }

    let novoTexto = prompt("Editar tarefa: ", title.textContent);

    if(novoTexto){
        title.textContent = novoTexto;
    }
}

// função de completar tarefa
function completeTask(task){
    const taskToComplete = task.parentNode;
    taskToComplete.classList.toggle("done");
}

// eventto de adicionar a tarefa
const addbtn = document.querySelector("#addbtn");

addbtn.addEventListener("click", function(e){
    e.preventDefault();

    addtask();
})