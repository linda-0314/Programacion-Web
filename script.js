const input = document.getElementById("tarea");
const boton = document.getElementById("agregar");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

let pendientes = 0;

function actualizarContador(){
    contador.textContent = pendientes;
}

function agregarTarea(){

    if(input.value.trim() === ""){
        alert("Escribe una tarea");
        return;
    }

    const li = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = input.value;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "x";

    li.appendChild(texto);
    li.appendChild(btnEliminar);

    lista.appendChild(li);

    pendientes++;
    actualizarContador();

    texto.addEventListener("click", () => {

        if(!texto.classList.contains("completada")){
            texto.classList.add("completada");
            pendientes--;
        }else{
            texto.classList.remove("completada");
            pendientes++;
        }

        actualizarContador();
    });

    btnEliminar.addEventListener("click", () => {

        if(!texto.classList.contains("completada")){
            pendientes--;
        }

        li.remove();
        actualizarContador();
    });

    input.value = "";
}

boton.addEventListener("click", agregarTarea);