// Open surprise
const openBtn = document.getElementById("openBtn");
const welcome = document.getElementById("welcome");
const main = document.getElementById("main");
const music = document.getElementById("music");

openBtn.onclick = () => {
    welcome.style.display = "none";
    main.style.display = "block";

    music.play().catch(() => {
        console.log("Music autoplay blocked until user interaction.");
    });

    startTyping();
    createHearts();
    setInterval(createHeart, 400);
    startSlider();
    startFireworks();
};

// ------------------------
// Photo Slider
// ------------------------

const slides = document.querySelectorAll(".slide");
let current = 0;

function startSlider() {
    setInterval(() => {

        slides[current].classList.remove("active");

        current = (current + 1) % slides.length;

        slides[current].classList.add("active");

    }, 3000);
}

// ------------------------
// Love Letter
// ------------------------

const message = `Happy Birthday My Dearest Bhargavi ❤️

Today is one of the most special days because it's the day the most beautiful girl was born.

Thank you for bringing happiness, love, and peace into my life.

Every smile of yours is my favorite memory.

Every moment with you is my favorite moment.

I don't know what the future holds,
but one thing I know for sure...

I will always care for you.

I will always support you.

I will always love you.

May all your dreams come true.

Stay happy.

Stay healthy.

Keep smiling forever.

Happy Birthday Once Again My Love ❤️

Forever Yours,

❤️ Pranith ❤️`;

let index = 0;

function startTyping() {

    const typing = document.getElementById("typing");

    const timer = setInterval(() => {

        typing.innerHTML += message.charAt(index);

        index++;

        if(index >= message.length){

            clearInterval(timer);

        }

    },45);

}

// ------------------------
// Hearts
// ------------------------

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(15+Math.random()*25)+"px";

    heart.style.animationDuration=(4+Math.random()*5)+"s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

function createHearts(){

    for(let i=0;i<30;i++){

        setTimeout(createHeart,i*150);

    }

}

// ------------------------
// Simple Fireworks
// ------------------------

const canvas=document.getElementById("fireworks");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

const particles=[];

function random(min,max){

return Math.random()*(max-min)+min;

}

function createFirework(){

let x=random(100,canvas.width-100);

let y=random(100,canvas.height/2);

for(let i=0;i<60;i++){

particles.push({

x,

y,

dx:random(-4,4),

dy:random(-4,4),

life:100

});

}

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach((p,index)=>{

ctx.beginPath();

ctx.arc(p.x,p.y,3,0,Math.PI*2);

ctx.fillStyle=`hsl(${Math.random()*360},100%,60%)`;

ctx.fill();

p.x+=p.dx;

p.y+=p.dy;

p.life--;

if(p.life<=0){

particles.splice(index,1);

}

});

requestAnimationFrame(draw);

}

function startFireworks(){

draw();

setInterval(createFirework,2000);

}

window.onresize=()=>{

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

};