function startMission(){

    const mission =
    document.querySelector(".mission-control");

    mission.innerHTML = `
        <h1 id="countdown">10</h1>
        <h2>LAUNCH SEQUENCE STARTED</h2>
    `;

    let count = 10;

    const timer = setInterval(() => {

        count--;

        document.getElementById("countdown").innerText =
        count;

        if(count <= 0){

            clearInterval(timer);

            launchRocket();
        }

    },1000);

}

function launchRocket(){

    document.querySelector(".mission-control").innerHTML = `

        <div id="launchArea">

            <div id="rocket">

    🚀

    <div id="flame"></div>

</div>

        </div>

        <h1>LIFTOFF!</h1>

    `;

    setTimeout(() => {

        startJourney();

    },5000);

}

function startJourney(){

    const milestones = [

        {
            year:"2004",
            title:"MISSION STARTED",
            text:"Ayush has entered Earth 🌍"
        },

        {
            year:"2010",
            title:"PRIMARY EDUCATION",
            text:"School mission successfully initiated 🏫"
        },

        {
            year:"2018",
            title:"A New Phase",
            text:"New adventures unlocked ⚡"
        },

        {
            year:"2023",
            title:"COLLEGE MISSION",
            text:"A new journey begins 🎓"
        },

        {
            year:"2026",
            title:"FINAL APPROACH",
            text:"Approaching Planet 22 🪐"
        }

    ];

    let index = 0;

    function showMilestone(){

        document.querySelector(".mission-control").innerHTML = `

        <h1>${milestones[index].title}</h1>

        <h2>Year ${milestones[index].year}</h2>

        <p>${milestones[index].text}</p>

        `;

        index++;

        if(index < milestones.length){

            setTimeout(showMilestone,3000);

        }else{

            setTimeout(showPlanet22,3000);

        }

    }

    showMilestone();

}

function showPlanet22(){

    document.querySelector(".mission-control").innerHTML = `

        <div id="earth">
            🌎
        </div>

        <h1>LEAVING EARTH</h1>

        <h2>Destination: Planet 22</h2>

    `;

    setTimeout(()=>{

        showPlanetLanding();

    },4000);

}

function showPlanetLanding(){

    document.querySelector(".mission-control").innerHTML = `

        <div id="landingScene">

            <div id="landingRocket">
                🚀
            </div>

            <div id="planet">
                🪐
            </div>

        </div>

        <h1>PLANET 22 REACHED</h1>

        <h2>MISSION SUCCESSFUL</h2>

    `;

    setTimeout(showBirthdayReveal,5000);

const missionSound =
new Audio("music/mission-complete.mp3");

missionSound.play();

}

function showBirthdayReveal(){

    document.querySelector(".mission-control").innerHTML = `

        <h1 id="birthdayText" class="birthday"></h1>

        <h2>
        Mission AY-22 Completed Successfully
        </h2>

        <div id="cakeSection">

    <h2 id="wishText">
    Make a Wish and Blow the Candles 💨🎂
</h2>

    <div id="candles">
    🕯️🕯️🕯️🕯️🕯️
</div>

    <div id="cake">
        🎂
    </div>

</div>

        <p>
        Wishing you happiness,
        success and amazing adventures ahead.
        </p>

        <div class="reward-panel">

            <button onclick="showMessage()">
                💌 Secret Message
            </button>

            <button onclick="showAchievements()">
                🏆 Achievements
            </button>

            <button onclick="showArchives()">
                📸 Mission Archives
            </button>

            <button onclick="showFutureMission()">
                🚀 Future Mission
            </button>

            <button onclick="showCertificate()">
                🎖️ Mission Certificate
            </button>

        </div>

        <div id="rewardContent"></div>

    `;

    setTimeout(() => {

    document.getElementById("candles").style.opacity = "0.3";

    document.getElementById("wishText").innerHTML =
    "✨ Wish Granted Commander ✨";

    startFireworks();

},5000);

    document.getElementById("birthdayText").innerHTML =
"Receiving Final Transmission...";


setTimeout(()=>{

    document.getElementById("birthdayText").innerHTML = "";

    typeBirthdayMessage();

},2000);

    launchCelebration();
console.log("Fireworks started");
    startFireworks();
}

function typeBirthdayMessage(){

    const message =
    "🎉 HAPPY 22nd BIRTHDAY AYUSH 🎉";

    let i = 0;

    const target =
    document.getElementById("birthdayText");

    const typing =
    setInterval(()=>{

        target.innerHTML += message.charAt(i);

        i++;

        if(i >= message.length){

            clearInterval(typing);
        }

    },100);

}

function showMessage(){

    document.getElementById("rewardContent").innerHTML = `

    <div class="card">

        <h2>🔐 CLASSIFIED TRANSMISSION</h2>

        <p>

        Dear Commander Ayush,

        Mission Control has been monitoring
        your journey for 22 years.

        Results:

        ✅ Amazing Brother

        ✅ Great Friend

        ✅ Hard Worker

        ✅ Future Legend

        Happy Birthday Commander.

        🚀 Mission Control

        </p>

    </div>

    `;
}

function showAchievements(){

    document.getElementById("rewardContent").innerHTML = `

    <div class="card">

        <h2>🏆 MISSION ANALYTICS</h2>

        <p>Friendship: 100%</p>
        <p>Humor: 100%</p>
        <p>Kindness: 100%</p>
        <p>Hard Work: 98%</p> <p>But aalsi at the same time 😂
        <p>Birthday Energy: 100%</p>

    </div>

    `;
}

function showArchives(){

    document.getElementById("rewardContent").innerHTML = `

    <div class="card">

        <h2>📸 MISSION ARCHIVES</h2>

        <div class="gallery">

            <div class="archive" onclick="openFile('birthday')">
                <img src="images/birthday.jpg">
                <p>Birthday Commander 🎂</p>
            </div>

            <div class="archive" onclick="openFile('college')">
                <img src="images/college.jpg">
                <p>Stylish 👑</p>
            </div>

             <div class="archive" onclick="openFile('college')">
                <img src="images/Sweet Memories.jpg">
                <p>Sweet Memories 📸</p>
            </div>

        </div>

    </div>

    `;
}

function showFutureMission(){

    document.getElementById("rewardContent").innerHTML = `

    <div class="card">

        <h2>🚀 NEXT ASSIGNMENT: MISSION 23</h2>

        <h3>Commander: Ayush</h3>

        <p>

        Mission Duration: 365 Days

        </p>

        <p>✅ Stay Healthy</p>

        <p>✅ Chase Big Dreams</p>

        <p>✅ Create Amazing Memories</p>

        <p>✅ Make Family Proud</p>

        <p>✅ Enjoy Every Moment</p>

        <p>✅ Stay Happy</p> 

        <h3>
        STATUS: READY FOR LAUNCH
        </h3>

    </div>

    `;
}

function openFile(type){

    if(type === "birthday"){

        document.getElementById("rewardContent").innerHTML = `
        <div class="card">

            <h2>📁 CLASSIFIED FILE 01</h2>

            <img src="images/birthday.jpg" class="big-photo">

            <h3>MISSION REPORT</h3>

            <p>Subject: Ayush</p>

            <p>Status: Birthday Commander 🎂</p>

            <p>Age: 22</p>

            <button onclick="showArchives()">
            ← Back To Archives
            </button>

        </div>
        `;
    }

    if(type === "college"){

        document.getElementById("rewardContent").innerHTML = `
        <div class="card">

            <h2>📁 CLASSIFIED FILE 02</h2>

            <img src="images/college.jpg" class="big-photo">

            <h3>MISSION REPORT</h3>

            <p>College Mission Activated 🎓</p>

            <button onclick="showArchives()">
            ← Back To Archives
            </button>

        </div>
        `;
    }

}

function showCertificate(){

    document.getElementById("rewardContent").innerHTML = `

    <div class="certificate">

        <h1>🏆 MISSION CERTIFICATE 🏆</h1>

        <h2>KM SPACE AGENCY</h2>

        <br>

        <p>This certifies that</p>

        <h1>COMMANDER AYUSH</h1>

        <p>has successfully completed</p>

        <h2>MISSION AY-22</h2>

        <br>

        <p>
        With excellence, determination,
        courage and awesomeness.
        </p>

        <br>

        <h3>STATUS: LEGENDARY ⭐</h3>

    </div>

    `;
}

function launchCelebration(){

    confetti({

        particleCount:300,

        spread:180,

        origin:{
            y:0.5
        }

    });

const music =
document.getElementById("bgMusic");

if(music){

    music.play();

}

}

function startFireworks(){

    const duration = 15000;
    const end = Date.now() + duration;

    const interval = setInterval(() => {

        confetti({
            particleCount:50,
            angle:60,
            spread:70,
            origin:{ x:0 }
        });

        confetti({
            particleCount:50,
            angle:120,
            spread:70,
            origin:{ x:1 }
        });

        if(Date.now() > end){
            clearInterval(interval);
        }

    },300);

}

function createStars(){

    const stars =
    document.getElementById("stars");

    for(let i=0;i<200;i++){

        const star =
        document.createElement("div");

        star.classList.add("star");

        const size =
        Math.random()*4 + 1;

        star.style.width =
        size + "px";

        star.style.height =
        size + "px";

        star.style.left =
        Math.random()*100 + "%";

        star.style.top =
        Math.random()*100 + "%";

        star.style.animationDuration =
        (Math.random()*3 + 1) + "s";

        stars.appendChild(star);

    }

}
createStars();

function createShootingStar(){

    const star =
    document.createElement("div");

    star.className = "shooting-star";

    star.style.left = "-50px";

    star.style.top =
    Math.random()*300 + "px";

    document.body.appendChild(star);

    let x = -50;
    let y = parseInt(star.style.top);

    const move = setInterval(()=>{

        x += 15;
        y += 5;

        star.style.left = x + "px";
        star.style.top = y + "px";

        if(x > window.innerWidth){

            clearInterval(move);

            star.remove();
        }

    },20);

}
setInterval(createShootingStar,7000);

window.onload = function(){
    window.scrollTo(0,0);
};

setTimeout(() => {

    const candles = document.getElementById("candles");

    if(candles){

        candles.innerHTML = "💨 💨 💨 💨 💨";

    }

},5000);

async function startBlowingCandles(){

    const stream = await navigator.mediaDevices.getUserMedia({
        audio:true
    });

    const audioContext = new AudioContext();

    const microphone =
    audioContext.createMediaStreamSource(stream);

    const analyser =
    audioContext.createAnalyser();

    microphone.connect(analyser);

    const dataArray =
    new Uint8Array(analyser.frequencyBinCount);

    function checkBlow(){

        analyser.getByteFrequencyData(dataArray);

        let volume =
        dataArray.reduce((a,b)=>a+b)/dataArray.length;

        if(volume > 50){

            document.getElementById("candles").innerHTML =
            "💨 💨 💨 💨 💨";

            document.getElementById("wishText").innerHTML =
            "✨ Wish Granted Commander ✨";

            startFireworks();

            return;
        }

        requestAnimationFrame(checkBlow);
    }

    checkBlow();
}