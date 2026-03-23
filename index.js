const playBoard=document.querySelector(".playboard");//generate food

let foodX,foodY;
let snakeX=5,snakeY=13;
//change posoition of food automatically
const changePosition=()=>{
    foodX=Math.floor((Math.random()*30))+1;
    foodY=Math.floor((Math.random()*30))+1;
}
const init=()=>{
    let markup=`<div class="food" style="grid-area:${foodX}/${foodY}"></div>`;
    markup+=`<div class="snake-head" style="grid-area:${snakeX}/${snakeY}"></div>`
    playBoard.innerHTML=markup;
}
changePosition()
init();