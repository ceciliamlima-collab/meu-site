function mostrarMensagem(){

  alert("Agendamento iniciado! Role a página e preencha o formulário.");

}

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){

  event.preventDefault();

  alert("Agendamento enviado com sucesso!");

  formulario.reset();

});

function mostrarProdutos(tipo){

  const lista = document.getElementById(tipo);

  if(lista.style.display === "block"){

    lista.style.display = "none";

    return;

  }

  let produtos = "";

  if(tipo === "racao"){

    produtos = `
      <p>🐶 Ração Golden - R$ 120,00</p>
      <p>🐱 Ração Whiskas - R$ 85,00</p>
      <p>🐾 Ração Premier - R$ 150,00</p>
    `;

  }

  if(tipo === "brinquedo"){

    produtos = `
      <p>🎾 Bola para cães - R$ 25,00</p>
      <p>🦴 Mordedor - R$ 30,00</p>
      <p>🐱 Arranhador para gatos - R$ 90,00</p>
    `;

  }

  if(tipo === "acessorio"){

    produtos = `
      <p>🦮 Coleira Premium - R$ 45,00</p>
      <p>🛏️ Caminha Pet - R$ 150,00</p>
      <p>👕 Roupa para pets - R$ 60,00</p>
    `;

  }

  lista.innerHTML = produtos;

  lista.style.display = "block";

}