let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorePara=document.querySelector("#user-score");
const compscorePara=document.querySelector("#comp-score");

const gencompchoice=()=>{
    const options=["rock","paper","scissor"];
    const index=Math.floor(Math.random()*3);
    return options[index];
};

const drawgame=()=>{
    msg.innerText="Draw.Play again";
    msg.style.backgroundColor="#081b31";
};

const showWinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        userscorePara.innerText=userscore;
        msg.innerText=`You win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        compscore++
        compscorePara.innerText=compscore;
        msg.innerText=`You lose, ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
};
const playGame=(userchoice)=>{
    const compchoice=gencompchoice();
    if(userchoice===compchoice)
    {
        drawgame();
    }
    else{
        let userwin = true;
        if(userchoice==="rock"){
            userwin = compchoice==="paper"?false:true;
        }else if(userchoice ==="paper"){
            userwin=compchoice==="scissor"?false:true;
        }else{
            userwin=compchoice==="rock"?false:true;
        }
        showWinner(userwin,userchoice,compchoice);
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice= choice.getAttribute("id");
        playGame(userchoice);
    });
});