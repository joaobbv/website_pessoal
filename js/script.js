window.addEventListener("load", () => {

    document.querySelectorAll(".fade-up").forEach((item) => {

        item.classList.add("show");

    });

});

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 30){

        navbar.style.background="rgba(0,0,0,.65)";

    }else{

        navbar.style.background="rgba(0,0,0,.35)";

    }

});