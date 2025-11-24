 function playSound(id) {
  let sound = document.getElementById(id);
  sound.currentTime = 0;
  sound.play();
}

function calculateFLAMES() {
  playSound("clickSound");

  let boy = document.getElementById("boy").value.toLowerCase().replace(/\s/g, "");
  let girl = document.getElementById("girl").value.toLowerCase().replace(/\s/g, "");

  if (!boy || !girl) {
    alert("Please enter both names!");
    return;
  }

  let bArr = boy.split("");
  let gArr = girl.split("");

  // Remove matching characters
  for (let i = 0; i < bArr.length; i++) {
    for (let j = 0; j < gArr.length; j++) {
      if (bArr[i] === gArr[j]) {
        bArr.splice(i, 1);
        gArr.splice(j, 1);
        i--;
        break;
      }
    }
  }

  let count = bArr.length + gArr.length;

  let flames = ["Friends", "Love", "Affection", "Marriage", "Enemy", "Siblings"];

  let emojis = {
    "Friends": "😎🤝",
    "Love": "😍❤️",
    "Affection": "😊💕",
    "Marriage": "💍✨",
    "Enemy": "😡⚔️",
    "Siblings": "😂👫"
  };

  let sounds = {
    "Friends": "friendsSound",
    "Love": "loveSound",
    "Affection": "affectionSound",
    "Marriage": "marriageSound",
    "Enemy": "enemySound",
    "Siblings": "siblingSound"
  };

  let idx = 0;
  while (flames.length > 1) {
    idx = (idx + count - 1) % flames.length;
    flames.splice(idx, 1);
  }

  let final = flames[0];

  document.getElementById("result").innerHTML = "Result: " + final;
  document.getElementById("emoji").innerHTML = emojis[final];

  // Play final result sound
  playSound(sounds[final]);
}
