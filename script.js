function mostrarMensagem(){
    alert("obrigado por clicar")
    console.log("novo clique no botão!")
   const titulo = document.getElementById("titulo");
    titulo.textContent = "Bem Vindo!";
}
function mudarmodo() {
  const titulo = document.getElementById("titulo");
  titulo.style.color = "#ffffff";
  document.body.style.backgroundColor = "#121212";
function mostrarIdade(){
    const idadeInput = document.getElementById("idade");
    const idade = idadeInput.value;
    alert("Sua idade é: " + idade);
  


}
}
