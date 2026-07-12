// ===========================
// YILDIZLAR
// ===========================

const stars = document.getElementById("stars");

for(let i=0;i<250;i++){

    const star=document.createElement("div");

    star.style.position="absolute";
    star.style.width=Math.random()*3+1+"px";
    star.style.height=star.style.width;

    star.style.background="white";

    star.style.borderRadius="50%";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.opacity=Math.random();

    star.style.boxShadow="0 0 8px white";

    star.style.animation=
        `twinkle ${2+Math.random()*4}s infinite`;

    stars.appendChild(star);

}


// ===========================
// ATEŞLİ KALPLER
// ===========================

const hearts=document.getElementById("hearts");

function createHeart(){

    const h=document.createElement("div");

    h.innerHTML="❤️‍🔥";

    h.style.position="fixed";

    h.style.left=Math.random()*100+"vw";

    h.style.top="110vh";

    h.style.fontSize=(20+Math.random()*40)+"px";

    h.style.transition="all 14s linear";

    h.style.pointerEvents="none";

    hearts.appendChild(h);

    setTimeout(()=>{

        h.style.transform=
        `translateY(-130vh)
         rotate(${Math.random()*720}deg)`;

        h.style.opacity="0";

    },20);

    setTimeout(()=>{

        h.remove();

    },14000);

}

setInterval(createHeart,250);


// ===========================
// DAKTİLO EFEKTİ
// ===========================

const message=`Lloro a solas, esperando con todas mis fuerzas una estrella fugaz, y si esa estrella me da la oportunidad de verte aunque sea por un segundo, entonces sonreiré a esta vida.

Te digo, como la mujer que cambió mi vida, que lo eres todo para mí, eres la que quiero que sea mi futuro, lo eres todo para mí y le has dado color a mi vida desde que entraste en ella.

Esta separación no es realmente una separación, pero sí lo es para nosotros, solo un muro. A veces saltaremos ese muro, y a veces lo atravesaremos y abriremos una ventana en medio.

El tiempo nos lo dirá, mi hermosa, te amo muchísimo. Nunca, jamás te entristezcas porque me voy, porque nos alejamos. Estaremos juntos, en el tiempo y en el lugar.

Estoy dispuesto a hacer lo que sea necesario por estar juntos, y soy tu amado esposo, tu amante, tu alma gemela.

Estas palabras no son suficientes, pero tú sabes el resto.

❤️‍🔥 Te amo muchísimo, mi amor. ❤️‍🔥`;

const typing=document.getElementById("typing");

let i=0;

function type(){

    if(i<message.length){

        typing.innerHTML+=message.charAt(i);

        i++;

        setTimeout(type,25);

    }

}

setTimeout(type,3000);


// ===========================
// GÜL YAPRAĞI
// ===========================

document.addEventListener("click",()=>{

    for(let i=0;i<25;i++){

        const rose=document.createElement("div");

        rose.innerHTML="🌹";

        rose.style.position="fixed";

        rose.style.left=Math.random()*100+"vw";

        rose.style.top="-40px";

        rose.style.fontSize="30px";

        rose.style.transition="all 6s linear";

        document.body.appendChild(rose);

        setTimeout(()=>{

            rose.style.transform=
            `translateY(120vh)
             rotate(${Math.random()*360}deg)`;

            rose.style.opacity="0";

        },30);

        setTimeout(()=>{

            rose.remove();

        },6000);

    }

setTimeout(()=>{

document.querySelector(".letter").style.opacity="1";

document.querySelector(".letter").style.transform="translateY(0)";

},5000);
document.addEventListener("mousemove",e=>{

const h=document.createElement("div");

h.innerHTML="❤️‍🔥";

h.style.position="fixed";

h.style.left=e.clientX+"px";

h.style.top=e.clientY+"px";

h.style.pointerEvents="none";

h.style.fontSize="20px";

h.style.transition=".8s";

document.body.appendChild(h);

setTimeout(()=>{

h.style.opacity="0";

h.style.transform="translateY(-40px) scale(1.8)";

},20);

setTimeout(()=>{

h.remove();

},800);

});

});