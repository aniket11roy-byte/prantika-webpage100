document.addEventListener('DOMContentLoaded', function(){
  const welcomeScreen = document.getElementById('welcome-screen');
  const songPrompt = document.getElementById('song-prompt');
  const mainInterface = document.getElementById('main-interface');
  const welcomeBtn = document.getElementById('welcome-btn');
  const songYesBtn = document.getElementById('song-yes');
  const bgSong = document.getElementById('bg-song');

  welcomeBtn.onclick = function() {
    welcomeScreen.style.display = "none";
    songPrompt.style.display = "flex";
  };

  songYesBtn.onclick = function() {
    songPrompt.style.display = "none";
    mainInterface.style.display = "block";
    bgSong.play().catch(()=>{});
  };

  const letterBox = document.querySelector(".box__letter");
  const openBtn = document.querySelector("#btn__letter");
  const closeBtn = document.querySelector(".close");
  if (openBtn && letterBox && closeBtn) {
    openBtn.onclick = function(){ letterBox.style.display = "block"; };
    closeBtn.onclick = function(){ letterBox.style.display = "none"; };
  }

  // Heart Rain background
  const heartRain = document.getElementById('heart-rain');
  for(let i=0; i<36; i++){
    const h = document.createElement("span");
    h.innerText = ["💕","💖","💗","❤️"][Math.floor(Math.random()*4)];
    h.style.position = 'absolute';
    h.style.left = (Math.random()*100) + 'vw';
    h.style.top = (Math.random()*96) + 'vh';
    h.style.fontSize = (1 + Math.random()*2) + 'rem';
    h.style.opacity = 0.4;
    h.style.pointerEvents = "none";
    heartRain.appendChild(h);
  }
});
