alert("BIENVENIDO AL LABORATORIO DE CAPACITACION");

document.querySelector('form').addEventListener('submit',function(e){
    e.preventDefault();

    const FullName = document.getElementById('exampleInputFullName').value;
    const age = document.getElementById('exampleInputAge').value;
    const ageNumber = parseInt(age);
    const mayorEdad = ageNumber>18 ? "si":"no";
    const role = document.getElementById('exampleInputRole').value;
    let roleMinus = role.toLowerCase();
    let valiRol = ""
    if(roleMinus == "tutor" || roleMinus == "visitor" || roleMinus == "coder"){
        valiRol = "si"
    }else{
        valiRol = "error"
    }
    // const rulesVali = rules == "yes" ? true:false;
    const hours = document.getElementById('exampleInputHours').value;
    const hoursNumero = parseInt(hours);
    const acepta = document.getElementById('aceptaNormas').checked;
    let acepta2 = ""
    if (acepta == true){
        acepta2 = "acepto"
            
    }else{
        acepta2 = "no acepto"
    }
    let risk = 0;
    if (ageNumber>=18 && ageNumber<=20){
        risk = risk + 3
    }if (roleMinus === "visitor"){
        risk = risk + 2 
    }if(hoursNumero<2){
        risk = risk + 1
    }
    let decision = ""
    if (ageNumber<18 && acepta2 == "acepto" && valiRol == "error"  ){
        decision = "DENEGAR"
    }else if (ageNumber>18 && acepta2 == "acepto" && valiRol !="error" && risk>=1){
        decision = "REVISION"
    }else{
        decision = "PERMITIR"
    }
    alert("el sistema esta procesando el check-in");

    document.getElementById('datosCard').innerHTML =`
    <ul class="list-group list-group-flush">
        <li class ="list-group-item"><strong>DECISION:</strong>${decision}</li>
        <li class="list-group-item"><strong>Nombre:</strong>${FullName}</li>
        <li class="list-group-item"><strong>Edad:</strong>${ageNumber}</li>
        <li class="list-group-item"><strong>Rol:</strong>${roleMinus}</li>
        <li class ="list-group-item"><strong>hours:</strong>${hoursNumero}</li>
        <li class = "list-group-item"><strong>acepta:</strong>${acepta2}</li>
        <li class ="list-group-item"><strong>Riezgo:</strong>${risk}</li>

    </ul>`




});
