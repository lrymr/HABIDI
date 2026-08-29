function openMemories() {

    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });

}

function openLetter() {

    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

}

function celebrate() {

    document.getElementById("popup").classList.add("show");

}

function closePopup() {

    document.getElementById("popup").classList.remove("show");

}

document.getElementById("popup").addEventListener("click", function(event) {

    if (event.target === this) {
        closePopup();
    }

});