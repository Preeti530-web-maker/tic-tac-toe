let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContanier = document.querySelector(".msg-contanier");
let msg = document.querySelector("#msg");

// yha cheak karna hai kis player ki turn hai pehle x ki fir o ki to us hisab se xke bad o aana chiye
// player o ki vale true hai to o print hoakr aayega ager valu false hai to x print hokar aayega
let turno = true; // player o vale player ki turn hai to hmare button par o print hokar aatega or x player ki turn hai x print hokar aayega

// hum sare ke sare wining pattern ko store kar skte hai iske liye 2d arrays ka use karege

const winPattern =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [0,4,7],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],

];
// game ko reset karne ke liye

const resetGame = () => {
    turno  = true;
    enableBoxes();
msgContanier.classList.add("hide");
};





// hmre button click kane par kaam kare uske liye

boxes.forEach((box) => {
box.addEventListener("click",() => {
   
    if(turno) { // player o ki turn hai to us case me o print karege or turno ko kardege false matlb ab player x ki turn hai
        box.innerText = "o";
        turno = false;
    } else { // dusre case me  agr palyer x ki turn hai to x print karva dege or fir turn palyer o ki hogi to o ki value true kar dege
        box.innerText = "x";
         turno = true;

        }
        box.disabled  = true;
        // jese he koi button click ho rha hai usi time par hme cheak karna hoga ki hmre pass koi winner aa rha uske liye ye caprate function use karege
         
        cheakWinner();
    });
});
// winner show ho jane par game fir se na chale isliye
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// jab nya game shuru ho to sare ke sare boxes enablke ho jaye

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    let winnerName;

    if (winner === "x") {
        winnerName = "praveen";
    } else {
        winnerName = "preeti";
    }

    msg.innerText = `Congratulations! Winner is ${winnerName}`;
    msgContanier.classList.remove("hide");
    disableBoxes();
};
const cheakWinner = () => {
for( let pattern of winPattern){
   
     let pos1val = boxes[pattern[0]].innerText
     let pos2val = boxes[pattern[1]].innerText
     let pos3val = boxes[pattern[2]].innerText

     if (pos1val !="" && pos2val !="" && pos3val != "" ) {
        if(pos1val === pos2val && pos2val === pos3val){
            showWinner(pos1val);
        }
    }
}
};




// jese he new btn par click kiya jaya new game start ho jayega

newGameBtn.addEventListener("click",resetGame);
// resstart btn par click karege game reset ho jayega
resetBtn.addEventListener("click",resetGame);



     





    

