document.addEventListener("DOMContentLoaded", function() {

    setTimeout(function() {
        const introScreen = document.getElementById("intro-screen");
        if (introScreen) {
            introScreen.style.display = "none";
        }
        
        document.body.style.overflow = "auto";
    }, 3000); 

});