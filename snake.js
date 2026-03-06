const board = document.querySelector(".game-board");
const scoreText = document.getElementById("score");

const size = 20;
let cells = [];
let snake = [42, 41];
let direction = 1;
let food = 0;
let score = 0;
let speed = 200;
let gameInterval;
let highScore = localStorage.getItem("highScore") || 0;

/* Create Grid */
for(let i=0;i<size*size;i++){
  const div=document.createElement("div");
  div.classList.add("cell");
  board.appendChild(div);
  cells.push(div);
}

/* Draw */
function draw(){
  cells.forEach(c=>c.classList.remove("snake","food"));
  snake.forEach(i=>cells[i].classList.add("snake"));
  cells[food].classList.add("food");
}

/* Generate Food */
function generateFood(){
  do{
    food=Math.floor(Math.random()*cells.length);
  }while(snake.includes(food));
}

/* Move */
function move(){
  const head=snake[0]+direction;

  if(
    head<0 ||
    head>=size*size ||
    (direction===1 && head%size===0) ||
    (direction===-1 && head%size===size-1) ||
    snake.includes(head)
  ){
    clearInterval(gameInterval);

    if(score>highScore){
      localStorage.setItem("highScore",score);
      highScore=score;
    }

    alert(`Game Over!\nScore: ${score}\nHigh Score: ${highScore}`);
    return;
  }

  snake.unshift(head);

  if(head===food){
    score++;
    generateFood();

    clearInterval(gameInterval);
    speed=Math.max(80,speed-5);
    gameInterval=setInterval(move,speed);
  }else{
    snake.pop();
  }

  scoreText.innerText=`Score: ${score} | High Score: ${highScore}`;
  draw();
}

/* Keyboard Control */
document.addEventListener("keydown",e=>{
  if(e.key==="ArrowRight" && direction!==-1) direction=1;
  if(e.key==="ArrowLeft" && direction!==1) direction=-1;
  if(e.key==="ArrowUp" && direction!==size) direction=-size;
  if(e.key==="ArrowDown" && direction!==-size) direction=size;
});

/* Mobile Button Control */
function setDirection(dir){
  console.log("Pressed:", dir);
  console.log("Old direction:", direction);

  if(dir==="right" && direction!==-1) direction=1;
  if(dir==="left" && direction!==1) direction=-1;
  if(dir==="up" && direction!==size) direction=-size;
  if(dir==="down" && direction!==-size) direction=size;

  console.log("New direction:", direction);
}

/* Swipe Control */
let startX=0;
let startY=0;

document.addEventListener("touchstart",e=>{
  startX=e.touches[0].clientX;
  startY=e.touches[0].clientY;
},{passive:false});

document.addEventListener("touchmove",e=>{
  e.preventDefault();
},{passive:false});

document.addEventListener("touchend",e=>{
  let endX=e.changedTouches[0].clientX;
  let endY=e.changedTouches[0].clientY;

  let diffX=endX-startX;
  let diffY=endY-startY;

  if(Math.abs(diffX)>Math.abs(diffY)){
    if(diffX>0) setDirection("right");
    else setDirection("left");
  }else{
    if(diffY>0) setDirection("down");
    else setDirection("up");
  }
});

/* Restart */
function restartGame(){
  clearInterval(gameInterval);
  snake=[42,41];
  direction=1;
  score=0;
  speed=200;
  generateFood();
  draw();
  scoreText.innerText=`Score: 0 | High Score: ${highScore}`;
  gameInterval=setInterval(move,speed);
}

/* Start */
generateFood();
draw();
scoreText.innerText=`Score: 0 | High Score: ${highScore}`;
gameInterval=setInterval(move,speed);
