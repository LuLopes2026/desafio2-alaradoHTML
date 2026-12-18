const botaoLua = document.getElementById('lua');
const botaoSol = document.getElementById('sol');


botaoLua.addEventListener("click", () =>{
    document.body.classList.add('dark-mode');
});

botaoSol.addEventListener("click", () =>{
    document.body.classList.remove('dark-mode');
});