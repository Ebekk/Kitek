const zdjecie = document.getElementById("kot1");
const okno = document.getElementById("okno");
const zamknij = document.getElementById("zamknij");

zdjecie.onclick = function(){
    okno.classList.add("active");
}

zamknij.onclick = function(){
    okno.classList.remove("active");
}