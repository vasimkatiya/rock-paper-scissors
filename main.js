
const buttons = document.querySelectorAll("button");
const  msgCon = document.querySelector(".msg-con");
const playSelect = document.querySelector(".play-select");
const compSelect = document.querySelector(".comp-select");



const computerChoise = () =>{
    const cohoise = ["rock","paper","scissor"];
    const idx = Math.floor(Math.random()*3);
    return cohoise[idx];
}

buttons.forEach((btn)=>{
    btn.addEventListener("click",(e)=>{
        e.preventDefault()
        let playerChoise = btn.textContent;
        playGame(playerChoise);
    })
})

const playGame = (playerChoise) =>{
    const pc = playerChoise;
    const cc = computerChoise();

    playSelect.innerText = `player : ${pc}`;
    compSelect.innerText = `computer : ${cc}`;

    if(pc=='rock'&& cc == 'scissor' || pc == 'scissor' && cc == 'paper'|| pc == 'paper' && cc=='rock')
        {
            msgCon.innerText = "player is won !"
        }
        else if(pc == cc){
            msgCon.innerText = "tie the game !"
            
        }
        else{
        msgCon.innerText = "computer is won !"
    }

}