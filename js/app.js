//obtenemos el valor de la terea del campo
function agregarTarea(){
    let nuevaTareaAdd = document.getElementById("nuevaTarea").value
   //validamos si el valor esta vacio
    if(nuevaTareaAdd === ""){
        alert("Por favor, ingresa una tarea")
        return
    }


    //crear un elemento en la lista
    let nuevaTarea = document.createElement("li")
    nuevaTarea.textContent = nuevaTareaAdd + ""

    //crear boton eliminar
    let botonEliminar = document.createElement("button")
    botonEliminar.textContent = "Eliminar"
    botonEliminar.onclick = function(){nuevaTarea.remove()}

    //agregar boton eliminar al elemento de la lista

    nuevaTarea.appendChild(botonEliminar)

   //agregar el elemento/ la tarea a la lista

   document.getElementById("listaTareas").appendChild(nuevaTarea)

   //limpiar el cuadro de texto del nombre de la tarea

   document.getElementById("nuevaTarea").value = ""
}



