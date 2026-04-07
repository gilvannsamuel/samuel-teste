// Configuração Firebase
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_DOMINIO",
  projectId: "SEU_ID",
};

// Inicializar
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Função login
function login() {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const msg = document.getElementById("mensagem");

  auth.signInWithEmailAndPassword(email, senha)
    .then(() => {
      msg.innerText = "Login realizado com sucesso!";
      msg.style.color = "green";
    })
    .catch(error => {
      msg.innerText = error.message;
      msg.style.color = "red";
    });
}