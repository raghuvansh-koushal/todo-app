// input button
const input = document.getElementById("input");

// all categories buttons
// const btn1 = document.getElementById("html");
// const btn2 = document.getElementById("css");
// const btn3 = document.getElementById("js");
// const btn4 = document.getElementById("react");
// const btn5 = document.getElementById("java");
// const btn6 = document.getElementById("sheet1");
// const btn7 = document.getElementById("sheet2");
// const btn8 = document.getElementById("aptitude");

// select
const status = document.getElementById("status");

// add
const add = document.getElementById("Add");

// delete
const Cont = document.querySelector(".Container");

add.addEventListener("click", function () {
    let task = input.value;
    input.value = "";
    let stat = "";
    
    if (status.value === "todo-cont") {
        stat = "🎯To do";
    } else if (status.value === "doing-cont") {
        stat  = "✨Doing";
    } else if (status.value === "done-cont") {
        stat  = "✅Done";
    }

    const TaskBox = document.createElement("div");
    TaskBox.classList.add("box");
    TaskBox.innerHTML = `
            <h2>${stat}</h2>
            <p>${task}</p>
            <button class="dlte">Delete <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM18 8H6V20H18V8ZM13.4142 13.9997L15.182 15.7675L13.7678 17.1817L12 15.4139L10.2322 17.1817L8.81802 15.7675L10.5858 13.9997L8.81802 12.232L10.2322 10.8178L12 12.5855L13.7678 10.8178L15.182 12.232L13.4142 13.9997ZM9 4V6H15V4H9Z"></path></svg></button>
        `;
    const del = TaskBox.querySelector(".dlte");
    console.log(del);
    
    del.addEventListener("click" , function(){
        Cont.removeChild(TaskBox);
    })
    Cont.appendChild(TaskBox);
})




