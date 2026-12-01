const formulario=document.querySelector(".formulario-votacion");
if(formulario){
    formulario.addEventListener("submit", function(event){event.preventDefault();
        alert("!TU VOTACION FUE ENVIADA!");
    });
}
const buscador= document.querySelector("#buscar-libros");
if (buscador){
    const libros=document.querySelectorAll(".card-libro");
    buscador.addEventListener("input",function(){
        const busqueda= buscador.value.toLowerCase().trim();
        libros.forEach(function(libro){
            const titulo=libro.querySelector("H3").textContent.toLowerCase();
            if (titulo.includes(busqueda)){
                libro.style.display="";
            }else{
                 libro.style.display="none";
            }
        })
    })
}
const botonRegistro=document.querySelector(".boton-Registrarse");
const botonLogin=document.querySelector(".boton-IniciarSesion");
const modalRegistro=document.querySelector("#modal-registro");
const modalLogin=document.querySelector("#modal-login");
const botonesCerrar=document.querySelectorAll(".cerrar-modal");
const enlacelogin=document.querySelector("#ir-inicio-sesion");
const enlaceRegistro=document.querySelector("#ir-registro");
function cerrarModales(){
    modalRegistro.style.display="none";
    modalLogin.style.display="none";
}
botonRegistro.addEventListener("click",function(){
    cerrarModales();
    modalRegistro.style.display="flex";
});
botonLogin.addEventListener("click",function(){
    cerrarModales();
    modalLogin.style.display="flex";
});
botonesCerrar.forEach(function(boton){
    boton.addEventListener("click",cerrarModales);
});
enlacelogin.addEventListener("click",function(event){
    event.preventDefault();
    cerrarModales();
    modalLogin.style.display="flex";
});
enlaceRegistro.addEventListener("click",function(event){
    event.preventDefault();
    cerrarModales();
    modalRegistro.style.display="flex";
});
[modalRegistro, modalLogin].forEach(function(modal) {
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            cerrarModales();
        }
    });
});