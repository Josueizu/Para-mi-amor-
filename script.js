function continuar(){

document.getElementById("cartaInicial").style.display="none";
document.getElementById("contenido").style.display="block";

}

// MENSAJE DE AMOR

function mostrarMensaje(){

document.getElementById("sorpresa").innerText =
"Te amo mucho Lissette Fernanda ❤️ Gracias por ser la mujer más especial de mi vida.";

crearCorazones();

}

// CREAR CORAZONES

function crearCorazones(){

for(let i=0;i<30;i++){

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(Math.random()*3+2)+"s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},4000);

}

}

// CORAZONES FLOTANDO SIEMPRE

setInterval(()=>{

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(Math.random()*3+3)+"s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},6000);

},500);