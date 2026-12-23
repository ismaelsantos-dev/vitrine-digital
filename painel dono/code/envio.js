const form = document.querySelector("#form-funcionamento");

async function envios(event) {
  event.preventDefault();

  try {
    const logo = document.querySelector("#input-logo-loja")?.files[0];
    const contato = document.querySelector("#input-whatsapp-loja")?.value.replace(/\D/g, "") ?? "";
    const endereco = document.querySelector("#input-endereco")?.value.trim() ?? "";
    const funcionamento = [
      ...(form ?? event.currentTarget).querySelectorAll('.grupo-dias input[name="dias"]:checked'),
    ].map((el) => el.value);
    const status = document.querySelector("#select-status-funcionamento")?.value ?? "";

    const formData = new FormData();
    if (logo) {
      formData.append("logo", logo);
    }
    formData.append("contato", contato);
    formData.append("endereco", endereco);
    formData.append("funcionamento", JSON.stringify(funcionamento));
    formData.append("status", status);

    const resposta = await fetch("http://localhost:3000/cadastro", {
      method: "POST",
      body: formData,
    });

    if (!resposta.ok) {
      throw new Error("coloque os dados corretamente por favor");
    }

    const resultado = await resposta.json();
    console.log("salvo", resultado);
  } catch (error) {
    console.error("erro no envio", error);
  }
}

form?.addEventListener("submit", envios);