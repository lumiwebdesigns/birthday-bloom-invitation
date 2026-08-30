// ============================
// BLOOM BIRTHDAY INVITATION
// LumiWeb Studio
// ============================

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

// ---------- Music ----------

musicBtn.onclick = () => {

    if(playing){
        music.pause();
        musicBtn.innerHTML = "🎵";
    }else{
        music.play();
        musicBtn.innerHTML = "🔊";
    }

    playing = !playing;
};

// ---------- Pages ----------

function showPage(pageId){

    document.querySelectorAll(".page").forEach(page=>{
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

}

// Page 1

document.getElementById("acceptBtn").onclick = ()=>{

    if(!playing){
        music.play();
        musicBtn.innerHTML="🔊";
        playing=true;
    }

    showPage("page2");

};

// ---------- Mystery Task ----------

const taskMsg = document.getElementById("taskMsg");

document.querySelectorAll(".wrong").forEach(btn=>{

    btn.onclick = ()=>{

        taskMsg.innerHTML = "❌ Oops! Try again 💕";

    };

});

document.querySelector(".correct").onclick = ()=>{

    taskMsg.innerHTML = "✅ Correct! Invitation Unlocked 🌸";

    setTimeout(()=>{

        showPage("page3");

    },1200);

};

// ---------- Final Button ----------

document.getElementById("finishBtn")?.addEventListener("click",()=>{

    alert("See you at the party! 🎉");

});