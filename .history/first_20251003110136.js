let boxes=document.querySelectorAll(".box");
let reset_btn=document.querySelector("#reset-btn");
let newButton=document.querySelector("new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turn0=true;

const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetGame=()=>{
    turn0=true;
    enableBoxes();
    msgContainer.classList.add("hide");
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turn0){
            box.innerText ="O";
            turn0=false;
        }else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();
    });
}
);
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner=(winner)=>{
    msg.innerText=`congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide"); 
    disableBoxes();
}
const checkWinner=()=>{
    for(let pattern of winpattern){
       let posvalue1=boxes[pattern[0]].innerText;
       let posvalue2=boxes[pattern[1]].innerText;
       let posvalue3=boxes[pattern[2]].innerText;
       if(posvalue1 != "" && posvalue2 != "" && posvalue3 !=""){
         if(posvalue1 === posvalue2 && posvalue2===posvalue3){
            console.log("winner",posvalue1);
            showWinner(posvalue1);
         }
       }
    }
};

newButton.addEventListener("click",resetGame);
reset_btn.addEventListener("click",resetGame);