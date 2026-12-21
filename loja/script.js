const tema = document.getElementById("btn-tema")

function mudarTema(){
  document.body.classList.toggle("tema");
 
}

tema.addEventListener("click",()=>{
mudarTema()
})

