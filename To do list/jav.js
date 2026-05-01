let add = document.getElementById("button");
let parent = document.getElementById("parent-container");
let table = document.getElementById("table");

let tabledata = JSON.parse(localStorage.getItem("Table")) || [];
add.addEventListener("click", (a) => {
  a.preventDefault();

 displaycard()
});

function displaycard() {

    let h1 = document.createElement("input");
    let divbox = document.createElement("div");
    let div1 = document.createElement("div");
    let input = document.createElement("input");
    let paragraph = document.createElement("p");
    let Submit = document.createElement("button");
    let deletenote = document.createElement("button");
    let deletebtn = document.createElement("button");
    let buttonbox = document.createElement("div");
    let StoreToTable = document.createElement("button");
    let DeleteStorage = document.createElement("button");
    DeleteStorage.innerText = "Del-Local";
    StoreToTable.innerText = "ToLocalStorage";
    Submit.innerText = "Submit";
    deletenote.innerText = "💥";
    deletebtn.innerText = "Delete";

    h1.placeholder = "Enter The Subject";
    input.placeholder = "Enter You Notes";

    //Class Assignment
    h1.classList.add("Title");
    div1.classList.add("cont1");
    input.classList.add("input1");
    paragraph.classList.add("par");
    Submit.classList.add("submit");
    deletebtn.classList.add("delbtn");
    deletenote.classList.add("deletenode");
    buttonbox.classList.add("buttonbox");
    divbox.classList.add("divbox");
    StoreToTable.classList.add("button");
   
      paragraph.textContent=element.para

    deletenote.onclick = function () {
      div1.remove();
    };
    deletebtn.onclick = function () {
      paragraph.textContent = ``;
    };
    Submit.onclick = function () {
      paragraph.textContent += input.value;
    };

    StoreToTable.onclick = function () {
    
      tabledata.push({para: paragraph.textContent});
      window.localStorage.setItem("Table", JSON.stringify(tabledata));
    };

    DeleteStorage.onclick = function () {
           
    };
    document.body.appendChild(divbox);
    divbox.appendChild(div1);
    buttonbox.append(
      Submit,
      deletebtn,
      deletenote,
      StoreToTable,
      DeleteStorage,
    );
    div1.append(h1, input, paragraph, buttonbox);
    // document.body.appendChild(div1);
 
}



// Using Reduce if Want A Single Element In array
// Useful For Accumulating Value
// let arr = [1,2,3,4,5]
// let deep = arr.reduce(add)

// function add(Accumulator,element){
//     return Accumulator+element;
// }

// setTimeout(()=>{
// console.log(deep)
// },2000)

//Output 15
