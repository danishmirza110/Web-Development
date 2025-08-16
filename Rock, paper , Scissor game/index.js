let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const  msg=document.querySelector("#msg");
const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#comp-score");


const playgame=(userchoice)=>{                            //final step
    console.log(`user click = ${userchoice}`);
    let compchoice=genComChoice();
    console.log(`computer choice = ${compchoice}`);
    if(userchoice===compchoice){
        drawgame();
    }else{
        let userwin=true;
        if(userchoice==="rock"){
            //paper,scissor
           userwin= compchoice==="paper"?false:true;
        }else if(userchoice==="paper"){
            // rock , scissor
            userwin= compchoice==="scissors"?false:true;
        }else{
            //rock , paper
            userwin= compchoice==="rock"?false:true;
        }
        showWinner(userwin);
    }
}

const drawgame=()=>{
    console.log("Draw");
    msg.innerText="Draw! Play Again";
    // msg.style.backgroundColor="";
}


const showWinner=(userwin)=>{
    if(userwin){
        userScore++;
        userscorepara.innerText=userScore;
        console.log("you win");
        msg.innerText="Congrats You win";
        msg.style.backgroundColor="Green";
    }else{
        console.log("you lose try again to win");
        compScore++;
        compscorepara.innerText=compScore;
        msg.innerText="You loose Try again";
        msg.style.backgroundColor="red";
    }
}



const genComChoice=()=>{                                 //step 3
    let options=["rock","paper","scissors"]
    // rock paper scissor
    const randIdx=Math.floor(Math.random()*3)
    return options[randIdx];
}

choices.forEach((choice) => {                        //step 2
    // console.log(choice);
    choice.addEventListener("click", () => {
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);
    });
});


