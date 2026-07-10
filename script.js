/* ==========================================
   Romantic Love Letter Website
   script.js
========================================== */

const envelope = document.getElementById("envelope");
const envelopeScreen = document.getElementById("envelopeScreen");
const letterScreen = document.getElementById("letterScreen");
const loveBtn = document.getElementById("loveBtn");
const surprise = document.getElementById("surprise");
const music = document.getElementById("music");

let opened = false;

/* =========================
      OPEN ENVELOPE
========================= */

envelope.addEventListener("click", () => {

    if(opened) return;

    opened = true;

    envelope.classList.add("open");

    // Start music
    if(music){
        music.play().catch(()=>{});
    }

    // Start animations
    startPetals();
    startHearts();

    // Show letter after animation
    setTimeout(()=>{

        envelopeScreen.classList.add("hidden");

        letterScreen.classList.remove("hidden");

    },1200);

});


/* =========================
      LOVE BUTTON
========================= */

loveBtn.addEventListener("click",()=>{

    surprise.classList.remove("hidden");

    createBurst();

});


/* =========================
      ROSE PETALS
========================= */

function startPetals(){

    setInterval(()=>{

        const petal=document.createElement("div");

        petal.className="petal";

        const flowers=[
            "🌹",
            "🌺",
            "🌸",
            "🌷"
        ];

        petal.innerHTML=flowers[Math.floor(Math.random()*flowers.length)];

        petal.style.left=Math.random()*100+"vw";

        petal.style.fontSize=
        (20+Math.random()*20)+"px";

        petal.style.animationDuration=
        (6+Math.random()*4)+"s";

        document.body.appendChild(petal);

        setTimeout(()=>{

            petal.remove();

        },10000);

    },250);

}


/* =========================
      HEARTS
========================= */

function startHearts(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="heart";

        const hearts=[
            "❤️",
            "💖",
            "💕",
            "💗",
            "💘",
            "💝"
        ];

        heart.innerHTML=
        hearts[Math.floor(Math.random()*hearts.length)];

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=
        (18+Math.random()*25)+"px";

        heart.style.animationDuration=
        (4+Math.random()*4)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },8000);

    },300);

}


/* =========================
      SURPRISE BURST
========================= */

function createBurst(){

    for(let i=0;i<120;i++){

        setTimeout(()=>{

            const heart=document.createElement("div");

            heart.innerHTML="❤️";

            heart.style.position="fixed";

            heart.style.left=Math.random()*100+"vw";

            heart.style.top=Math.random()*100+"vh";

            heart.style.fontSize=
            (20+Math.random()*40)+"px";

            heart.style.pointerEvents="none";

            heart.style.transition="1.5s";

            document.body.appendChild(heart);

            setTimeout(()=>{

                heart.style.transform=
                "translateY(-120px) scale(2)";

                heart.style.opacity="0";

            },20);

            setTimeout(()=>{

                heart.remove();

            },1800);

        },i*20);

    }

}