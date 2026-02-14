// change screens
function nextScreen(screenNumber){

    // hide all screens
    let screens = document.getElementsByClassName("screen");
    for(let i=0;i<screens.length;i++){
        screens[i].classList.add("hidden");
    }

    // show selected screen
    document.getElementById("screen"+screenNumber).classList.remove("hidden");

    // 💔 IF rejection screen open → play sad song
    if(screenNumber == 7){
        let sad = document.getElementById("sadSong");
        sad.currentTime = 0;
        sad.play();
    }
}


// open gift
function openGift(){

    // create confetti explosion
    for(let i=0;i<120;i++){

        let confetti=document.createElement("div");
        confetti.classList.add("confetti");

        // random colors
        let colors=["#ff4d6d","#ffd166","#06d6a0","#118ab2","#ffffff","#ff85a1"];
        confetti.style.backgroundColor=colors[Math.floor(Math.random()*colors.length)];

        // random position
        confetti.style.left=Math.random()*100+"vw";

        // random fall speed
        confetti.style.animationDuration=(Math.random()*3+2)+"s";

        document.body.appendChild(confetti);

        // remove after fall
        setTimeout(()=>{
            confetti.remove();
        },5000);
    }

    // wait 2 seconds then go to ring
    setTimeout(function(){
        nextScreen(5);
    },2000);
}


// when ring is touched
function showHands(){
    nextScreen(6);

    let video = document.getElementById("lovevideo");
    video.currentTime = 0;
    video.muted = false;

    // small delay so screen loads first
    setTimeout(function(){
        video.play();
    }, 500);
}

function playMusic(){
    let video = document.getElementById("lovevideo");
    video.currentTime = 0;
    video.muted = false;
    video.play();
}
// falling hearts
setInterval(function(){
    const heart=document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML="💖";
    heart.style.left=Math.random()*100+"vw";
    heart.style.animationDuration=(Math.random()*3+3)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);

},500);

