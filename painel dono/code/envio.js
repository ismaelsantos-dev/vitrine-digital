const button = querySelector(".btn-primario")

async function envios(event){
    event.preventDefault()
  try{
    const logo = document.querySelector("#input-logo-loja").files[0]
    const contato = document.querySelector("#input-whatsapp-loja").value.replace(/\D/g, "")
    const endereco = document.querySelector("#input-endereco").value.trim()

  }  
}