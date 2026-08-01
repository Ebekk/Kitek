const zdjecia = document.querySelectorAll(".foto");
const modal = document.getElementById("okno");
const duze = document.getElementById("duzeZdjecie");
const opis = document.getElementById("opis");
const zamknij = document.getElementById("zamknij");

zdjecia.forEach(function(element){

    element.onclick = function(){

        modal.classList.add("active");

        duze.src = element.src;

        opis.innerHTML = "Zdjęcie przedstawia: " + element.alt;

    }

});

zamknij.onclick = function(){

    modal.classList.remove("active");

}