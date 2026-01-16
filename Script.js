alert("BIENVENIDO AL LABORATORIO DE CAPACITACION")
const usuario = [];
const FullName = prompt("Ingrese nombre completo");
const age = prompt("ingrese su edad: ");
const ageNumero = parseInt(age);
const mayorEdad = ageNumero > 18 ? "si":"no"

const role = prompt("ingrese su rol (Coder|Tutor|Visitor)");
let roleMinus = role.toLowerCase();
let valiRol = "no"
if (roleMinus=="coder"){
    valiRol = "si"

}else if (roleMinus=="tutor"){
    valiRol = "si"
}else if (roleMinus=="visitor"){
    valiRol = "si"
}else{
    valiRol = "error"
}

const rules = prompt("acepta las reglas del Lab (yes or no)");
const rulesVali = rules == "yes" ? true:false;
const hours = prompt("Horas disponibles 1 hasta 12");
const hoursNumero = parseInt(hours);

alert("el sistema esta procesando el check-in");

usuario[0] = {
    fullName : FullName,
    age : ageNumero,
    role:roleMinus,
    valiRol:valiRol,
    rules:rulesVali,
    hours:hoursNumero,
    mayorEdad:mayorEdad
}

console.log(usuario);

let risk = 0;

const edad = usuario[0].age;
const rol = usuario[0].valiRol;
const ValRol = usuario[0].role;
const horas = usuario[0].hours;
const reglas = usuario[0].rules;

if (horas<2){
    risk = risk + 1
}

if (ValRol === "visitor"){
    risk = risk + 2
}

if (edad>=18 && edad<=20){
    risk = risk + 3
}

alert("el riezgo es de: " + risk)

let decision = "off";

if (edad<18 && reglas == false && rol == "error"){
    alert(`DENEGAR \nMOTIVOS\n1.Menor de edad\n2.No acepto reglas\n3.Rol erroneo:${roleMinus}`)

}else if (edad>18 && reglas == true && rol != "error" &&  risk>=1){
    alert(`REVISION\nMOTIVOS\n1.Riezgo mayor a 1\n2.Rol permitido: ${roleMinus}`)
}else {
    alert(`PERMITIR\nMOTIVOS\n.1.Cumple todos los requisitos\n1.Rol permitido: ${roleMinus}`)
}



