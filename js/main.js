document.getElementById("menuToggle").onclick = function() {
    document.getElementById("navLinks").classList.toggle("show");
};

window.addEventListener("scroll", function() {
    document.querySelectorAll(".fade-in").forEach(el => {
        if(el.getBoundingClientRect().top < window.innerHeight - 100){
            el.classList.add("visible");
        }
    });
});