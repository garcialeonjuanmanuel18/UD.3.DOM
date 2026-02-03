let nombre=prompt("dime tu nombre");
let apellido=prompt("dime tu apellido");
let edad=prompt("dime tu apellido");
let div2= document.getElementById("div2");

let tabla = "<table border = '1'>"+
    "<tr>"+
        "<td>Tu nombre es: nombre</td>"+
        "<td>Tu apellido es: apellido</td>"+
        "<td>Tu edad es: edad</td>"+
    "</tr>"+
"</table>"

div2.innerHTML = tabla;