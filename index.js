let boxes=document.querySelectorAll(".box");
let resetbtn=document.getElementById("Reset-Button");
let turnO=true;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
      if(box.textContent!=""){
        return
      }
      if(turnO==true){
        box.textContent="O";
        turnO=false;
      }
      else
      {box.textContent="X";
        turnO=true;
      }
      checkWinner()
    })
})
const winningPattern=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
checkWinner=()=>{
    for(pattern of winningPattern){
        pos1=boxes[pattern[0]].innerText;
        pos2=boxes[pattern[1]].innerText;
        pos3=boxes[pattern[2]].innerText;
        if(pos1!=""& pos2!=""& pos3!=""){
            if(pos1== pos2 & pos2 == pos3){
                para.textContent="Winner ="+pos1;
                setTimeout(()=>{
                    location.reload()
                },2000)
            }
        }
    }
}
resetbtn.addEventListener("click",()=>{
    boxes.forEach(box =>{
        box.innerText ="";
    });
});
para.style.color="red";


// let box=document.querySelectorAll(".box");
// let turnO=true;
// const winningPattern=[
//     [0,1,2],
//     [3,4,5],
//     [6,7,8],
//     [0,3,6],
//     [1,4,7],
//     [2,5,8],
//     [0,4,8],
//     [2,4,6]
// ];
// boxes.forEach(box => {
//     box.addEventListener("click",()=>{
//         if(box.innerText !=="")return;
//         if(turnO){
//             box.innerText="O";
//             turnO=false;
//         }else{
//             box.innerText="X";
//             turnO=true;
//         }
//         checkWinner();
//     });
    
// });
// function checkWinner(){
//     for(let pattern of winPattern){
//         let pos1=boxes[pattern[0]].innerText;
//         let pos2=boxes[pattern[1]].innerText;
//         let pos3=boxes[pattern[2]].innerText;

//         if(pos1!==""&& pos2!==""&& pos3!==""){
//             if(pos1 === pos2 !== "" && pos3 !==""){
//           alert("Winner is" +pos1);
//             }
//         }
//     }
// }





















