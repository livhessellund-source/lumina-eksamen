"use strict";

//højttaler billeder 
const speaker = document.querySelector("#speaker");

//farve prikker 
const farvePrikker = document.querySelectorAll(".farve-prik");
console.log("Antal farveprikker:", farvePrikker.length);
//billeder af højttalerne i forskellige farver 
const billeder = {
    pink: "img/pink.png",
    groen: "img/groen.png",
    lilla: "img/lilla.png",
    hvid: "img/raahvid.png"
};

//farve skrifter når man klikker på prikkerne
farvePrikker.forEach(prik => {
    prik.addEventListener("click", function() {
        const farve = this.dataset.farve;
        
        
        if (billeder[farve]) {
            speaker.src = billeder[farve];
            console.log("valgt farve:", farve);
        }
    });
});


