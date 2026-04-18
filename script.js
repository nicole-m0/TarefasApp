// DATA
var dataElemento = document.getElementById('dataAtual');
var hoje = new Date();
var dia = String(hoje.getDate()).padStart(2, '0');
var mes = String(hoje.getMonth() + 1).padStart(2, '0');
var ano = hoje.getFullYear();

dataElemento.innerText = hoje.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long"
});

// ADICIONAR TAREFA
var adicionarTarefa = document.getElementById('adicionar');
var tarefa = document.getElementById('tarefa');
var horario = document.getElementById('horario');
var concluida = document.getElementById('concluidatf');
var pendente = document.getElementById('pendentetf');
var listaTarefas = document.getElementById('listaTarefas');

let pomodoroPlaner = {
    tarefas: [],

    adicionar: function(texto){
        if(texto.trim() === ""){
            alert("Digite sua tarefa!");
            return
        }

        // para salvar o texto digitado:
        this.tarefas.push({
            texto: texto,
            horario: horario.value,
            concluida: false
        })


        localStorage.setItem("tarefas", JSON.stringify(this.tarefas));
        tarefa.value = "";
        horario.value = "";
        this.renderizar();
    },

    renderizar: function(){
        listaTarefas.innerHTML = "";

        for(let i = 0; i < this.tarefas.length ; i++){
            let item = this.tarefas[i];
            let li = document.createElement("li");

            // define o ícone dependendo do estado:
            let check = item.concluida ? "✔️" : "✔";

            li.innerText = item.horario + " - " + item.texto + "" + check;

            

            // tootip (alt do HTML = title do js):
            li.title = item.concluida ? "Marcar como concluída" : "Desmarcar como concluída";

            // clique
            li.onclick = () => {
                item.concluida = !item.concluida;

                localStorage.setItem("tarefas", JSON.stringify(this.tarefas));
                this.renderizar();
            }

            listaTarefas.appendChild(li);
        }
    }
}

let dadosSalvos = localStorage.getItem("tarefas");

if(dadosSalvos){
    pomodoroPlaner.tarefas = JSON.parse(dadosSalvos);
    pomodoroPlaner.renderizar();
}

adicionarTarefa.addEventListener("click", function(){
    pomodoroPlaner.adicionar(tarefa.value);
})