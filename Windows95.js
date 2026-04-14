// Off-screen items



let offScreen = document.querySelector(".Off-screen");
const safeTxt = document.getElementById("safetxt");
const startupBtn = document.getElementById("startupBtn");
const startupTxt = document.getElementById("startupTxt");



// Startup screen items



const startupBackground = document.getElementById("startupbackground");
const startupAudio = document.getElementById("startupAudio");



// Home screen items



let homeScreenSetup = document.querySelector(".Home-screen-setup");
const errorAudio = document.getElementById("errorAudio");
const wallpaper = document.getElementById("wallpaper");
let taskbar = document.getElementById("taskbar");
const startBtn = document.getElementById("startBtn");
const startBtn2 = document.getElementById("startBtn2");
const shutBtn = document.getElementById("shutBtn");

const clock = document.getElementById("clock");
const hrs = document.getElementById("hrs");
const min = document.getElementById("min");

const criticBattery = document.getElementById("criticBattery");



//Battery information window application items



let winBatteryInfo = document.getElementById("winBatteryInfo");
const winBatteryInfoBackground = document.getElementById("winBatteryInfoBackground");
const criticBattery2 = document.getElementById("criticBattery2");
const winBatteryTitleTxt = document.getElementById("winBatteryTitleTxt");
const winBatteryInfoTxt = document.getElementById("winBatteryInfoTxt");
const batteryInfoBtnRow = document.getElementById("batteryInfoBtnRow");
const dingAudio = document.getElementById("dingAudio");



//Shutdown window application items



const windowContainer = document.querySelector(".window-container");
const shutWindowTitleBar = document.querySelector(".shutWindowTitleBar");
const buttonRow = document.querySelector(".button-row");



//General buttons



let closeBtn = document.getElementById("closeBtn");
let yesBtn = document.getElementById("yesBtn");
let noBtn = document.getElementById("noBtn");
let okBtn = document.getElementById("okBtn");



//Shutdown screen items



const shutBackground = document.getElementById("shutbackground");
const shutAudio = document.getElementById("shutAudio");



// Startup button action



function startup(){
    startupBtn.style.display = "none";
    safeTxt.style.display = "none";
    startupBackground.style.display = "block";
    startupAudio.play();
    startupAudio.volume = 0.5;
    setTimeout(() => {
        startupBackground.style.display = "none";
        document.querySelectorAll(".Home-screen-setup *").forEach(item => {
            item.style.display = "flex";
        });
        startBtn2.style.display = "none";
    }, 5000);

}



// Home screen functions/actions



function start(){
    startBtn2.style.display = "flex";
    document.querySelectorAll("#shutBtnItems *").forEach(item => {
        item.style.display = "flex";
    });
}

function start2(){
    startBtn2.style.display = "none";
    document.querySelectorAll("#shutBtnItems *").forEach(item => {
        item.style.display = "none";
    });
}



// Clock display



setInterval(() => {
    let currentTime = new Date();

    hrs.innerHTML = (currentTime.getHours()<10?"0":"") + currentTime.getHours();
    min.innerHTML = (currentTime.getMinutes()<10?"0":"") + currentTime.getMinutes();

}, 1000);



//Battery window display


function batteryInfo(){
    winBatteryInfoBackground.style.display = "block";
    criticBattery2.style.display = "flex";
    winBatteryTitleTxt.style.display = "inline";
    winBatteryInfoTxt.style.display = "inline";
    batteryInfoBtnRow.style.display = "flex";
    batteryInfoBtnRow.appendChild(okBtn);
    okBtn.style.display = "flex";
    dingAudio.play();
}

    okBtn.addEventListener("click", function(){
        if(winBatteryInfoBackground.style.display === "block" && criticBattery2.style.display === "flex" && winBatteryTitleTxt.style.display ===
        "inline" && winBatteryInfoTxt.style.display ==="inline"){
            winBatteryInfoBackground.style.display = "none";
            criticBattery2.style.display = "none";
            winBatteryTitleTxt.style.display = "none";
            winBatteryInfoTxt.style.display = "none";
            okBtn.style.display = "none";
        }
        
    });



//Functions for shutdown window items



function shutdown(){
    windowContainer.style.display = "flex";
    shutWindowTitleBar.appendChild(closeBtn);
    closeBtn.style.display = "flex";
    closeBtn.style.left = "655px";
    closeBtn.style.top = "-1px";
    buttonRow.appendChild(yesBtn);
    yesBtn.style.display = "flex";
    yesBtn.style.left = "70px";
    buttonRow.appendChild(noBtn);
    noBtn.style.display = "flex";
    noBtn.style.left = "330px";


    function shutdownVerification(){
        if(document.getElementById("shutChoice").checked){
            shutWindowTitleBar.removeChild(closeBtn);
            buttonRow.removeChild(yesBtn||noBtn);
            windowContainer.style.display = "none";
            document.querySelectorAll(".Home-screen-setup *").forEach(item => {
                item.style.display = "none";
            });
            document.querySelectorAll(".Home-screen-items *").forEach(item => {
                item.style.display = "";
            });
            document.querySelectorAll(".reusable-buttons *").forEach(item => {
                item.style.display = "";
            });
            shutBackground.style.display = "flex";
            shutAudio.play();
            shutAudio.volume = 0.5;

            setTimeout(() => {
                shutBackground.style.display = "none"
                document.querySelectorAll(".Off-screen *").forEach(item => {
                    item.style.display = "flex";
                });
            }, 5000);

            yesBtn.removeEventListener("click", shutdownVerification);

        }

        if(document.getElementById("shutChoice2").checked){
            shutWindowTitleBar.removeChild(closeBtn);
            buttonRow.removeChild(yesBtn||noBtn);
            windowContainer.style.display = "none";
            document.querySelectorAll(".Home-screen-setup *").forEach(item => {
                item.style.display = "none";
            });
            document.querySelectorAll(".Home-screen-items *").forEach(item => {
                item.style.display = "";
            });
            document.querySelectorAll(".reusable-buttons *").forEach(item => {
                item.style.display = "";
            });
            shutBackground.style.display = "flex";
            shutAudio.play();
            shutAudio.volume = 0.5;

            setTimeout(() => {
                shutBackground.style.display = "none";
            }, 5000);

            setTimeout(() => {
                startupTxt.style.display = "flex";
            }, 7000);

            setTimeout(() => {
                startupTxt.style.display = "none";
                startup();
            }, 10000);

            yesBtn.removeEventListener("click", shutdownVerification);

        }

        if(document.getElementById("shutChoice").checked === false && 
            document.getElementById("shutChoice2").checked === false){
            errorAudio.currentTime = "0";
            errorAudio.play();    
        }
    }


    if(windowContainer.contains(closeBtn||noBtn)){
        closeBtn.addEventListener("click", function(){
            shutWindowTitleBar.removeChild(closeBtn);
            buttonRow.removeChild(yesBtn||noBtn);
            windowContainer.style.display = "none";
            yesBtn.removeEventListener("click", shutdownVerification);
        });

        noBtn.addEventListener("click", function(){
            shutWindowTitleBar.removeChild(closeBtn);
            buttonRow.removeChild(yesBtn||noBtn);
            windowContainer.style.display = "none";
            yesBtn.removeEventListener("click", shutdownVerification);
        });
    }


    if(windowContainer.contains(yesBtn)){
        yesBtn.addEventListener("click", shutdownVerification)
    }
}




//Function triggers



startupBtn.addEventListener("click", startup);
startBtn.addEventListener("click", start);
startBtn2.addEventListener("click", start2);
shutBtn.addEventListener("click", () => {
    shutdown();
    start2();
});
wallpaper.addEventListener("click", start2);
criticBattery.addEventListener("click", batteryInfo);