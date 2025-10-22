let backgroundmusic;
let backgroundImage;
let playerWalkGif, playerPunchGif;
let enemyWalkGif, enemyAttackGif;

let player = { x: 0, y: 450, hp: 70, maxHp: 70, speed: 1.2 };
let enemy = { x: 0, y: 450, hp: 70, maxHp: 70, speed: 1.2 };
let message = "CLICK MOUSE TO PUNCH";

const DAMAGE = 10;
const ATTACK_RANGE = 1;
const ATTACK_DURATION = 500;

// Health bar sizes
const BAR_WIDTH = 400;  
const BAR_HEIGHT = 30;  

let isRyuAttacking = false;
let ryuAttackStartTime = 0;

let isPhobosAttacking = false;
let phobosAttackStartTime = 0;

function preload() {
  backgroundImage = loadImage('assets/sprites/SFA2_Shanghai.png');
  backgroundmusic = loadSound('assets/music/dudleyTheme.mp3'); 
  playerWalkGif = loadImage('assets/sprites/ryu-walkf.gif');
  playerPunchGif = loadImage('assets/sprites/ryu-mp.gif');
  enemyWalkGif = loadImage('assets/sprites/phobos-walkforward1.gif');
  enemyAttackGif = loadImage('assets/sprites/huitzil-blz.gif');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  textSize(18);
  resetPositions();
  userStartAudio();
  if (backgroundmusic && !backgroundmusic.isPlaying()) {
    backgroundmusic.setVolume(0.4);
    backgroundmusic.loop();
  }
}

function resetPositions() {
  player.x = width / 4;
  enemy.x = (width / 4) * 3;
}

function draw() {
  background(0);
  if (backgroundImage) image(backgroundImage, 0, 0, width, height);

  // Health bars for characters
  drawStageHealthBar(player, true);
  drawStageHealthBar(enemy, false);

  let distance = dist(player.x, player.y, enemy.x, enemy.y);

  // Movement
  if (!isRyuAttacking && player.hp > 0 && distance > ATTACK_RANGE) player.x += player.speed;
  if (!isPhobosAttacking && enemy.hp > 0 && distance > ATTACK_RANGE) enemy.x -= enemy.speed;

  // Ryu sprite
  if (isRyuAttacking && playerPunchGif) {
    image(playerPunchGif, player.x - 55, player.y - 140, 110, 140);
    if (millis() - ryuAttackStartTime > ATTACK_DURATION) {
      if (distance < ATTACK_RANGE) {
        enemy.hp -= DAMAGE;
        if (enemy.hp < 0) enemy.hp = 0;
        message = `Enemy took ${DAMAGE} damage!`;
        resetPositions();
      }
      isRyuAttacking = false;
    }
  } else if (playerWalkGif) {
    image(playerWalkGif, player.x - 55, player.y - 140, 110, 140);
  }

// Phobos sprite
let phobosWidth = 140;
let phobosHeight = 160;
let phobosY = enemy.y - phobosHeight;

if (isPhobosAttacking && enemyAttackGif) {
  image(enemyAttackGif, enemy.x + phobosWidth / 2, phobosY, -phobosWidth, phobosHeight);

  if (millis() - phobosAttackStartTime > ATTACK_DURATION) {
    if (dist(player.x, player.y, enemy.x, enemy.y) < ATTACK_RANGE) {
      player.hp -= DAMAGE;
      if (player.hp < 0) player.hp = 0;
      message = `You took ${DAMAGE} damage!`;
      resetPositions();
    }
    isPhobosAttacking = false;
  }
} else if (enemyWalkGif) {
  image(enemyWalkGif, enemy.x + phobosWidth / 2, phobosY, -phobosWidth, phobosHeight);
}

  // Phobos attack trigger
  if (!isPhobosAttacking && distance < ATTACK_RANGE && enemy.hp > 0) {
    isPhobosAttacking = true;
    phobosAttackStartTime = millis();
  }

  // Results
  if (player.hp <= 0) message = "KO! You Lose!";
  if (enemy.hp <= 0) message = "KO! You Win!";

  // Message box
  fill(0, 0, 0, 150);
  rect(0, height - 200, width, 60);
  fill(255);
  textSize(18);
  text(message, width / 2, height - 800 + 30);
}

// Health bar design
function drawStageHealthBar(character, isPlayer) {
  const stageMarginX = 200; 
  const stageMarginY = 160; 
  const y = stageMarginY;
  const x = isPlayer ? stageMarginX : width - BAR_WIDTH - stageMarginX;
  const hpPercent = character.hp / character.maxHp;

  fill(100); 
  rect(x, y, BAR_WIDTH, BAR_HEIGHT);

  fill(0, 200, 0); 
  rect(x, y, BAR_WIDTH * hpPercent, BAR_HEIGHT);
}

// Player attack input
function mousePressed() {
  if (!isRyuAttacking && player.hp > 0 && enemy.hp > 0) {
    isRyuAttacking = true;
    ryuAttackStartTime = millis();
  }
}