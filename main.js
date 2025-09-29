
const buttons = document.querySelectorAll("button");
const  msgCon = document.querySelector(".msg-con")



const computerChoise = () =>{
    const cohoise = ["rock","paper","scissor"];
    const idx = Math.floor(Math.random()*3);
    return cohoise[idx];
}
