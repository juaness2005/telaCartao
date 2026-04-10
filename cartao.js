
const btnTema = document.querySelector("#btnTema");

btnTema.addEventListener("click", toggleDarkMode);

function toggleDarkMode(){
    document.body.classList.toggle("dark");
}

