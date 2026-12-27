let addbtn = document.getElementById("addbtn");
let cardlist = document.getElementById("cardlist");
let formbox = document.getElementById("formbox");
let formtitle = document.getElementById("formtitle");
let idbox = document.getElementById("idbox");
let idinput = document.getElementById("idinput");
let titleinput = document.getElementById("titleinput");
let descinput = document.getElementById("descinput");
let dateinput = document.getElementById("dateinput");
let savebtn = document.getElementById("savebtn");
let cancelbtn = document.getElementById("cancelbtn");

let tasks = [
    { id: 1, title: "CSS", description: "Cascading stylesheet", date: "2026-10-15" },
    { id: 2, title: "JAVASCRIPT", description: "Dynamic programming language", date: "2026-10-18" },
    { id: 3, title: "REACT", description: "Frontend framework", date: "2026-10-20" },
    { id: 4, title: "HTML", description: "Hyper text markup language", date: "2026-10-12" },
    { id: 5, title: "BOOTSTRAP", description: "Css framework", date: "2026-10-25" }
];

let editIndex = null;

// blue cards
function show() {
    let content = tasks.map(function(item,index){
        return `
        <div class="card">
                <p>${item.title}</p>
                <p>${item.description}</p>
                <p>${item.date}</p>
                <i class="fa-solid fa-pen-to-square" onclick="editTask(${index})"></i>
                <i class="fa-solid fa-trash" onclick="deleteTask(${index})"></i>
            </div>
        `
    }).join("");

    cardlist.innerHTML = content;
}

// Open Add Form
addbtn.addEventListener("click", function() {
    editIndex = null;
    formtitle.textContent = "Add";
    savebtn.textContent = "Add";
    idbox.style.display = "none";

    titleinput.value = "";
    descinput.value = "";
    dateinput.value = "";

    cardlist.style.display = "none";
    formbox.style.display = "block";
});

// Save Add or Update
savebtn.addEventListener("click", function() {
    if (titleinput.value === "" || descinput.value === "" || dateinput.value === "") {
        alert("Please fill all fields");
        return;
    }

    if (editIndex === null) {
        let newTask = {
            id: tasks.length + 1,
            title: titleinput.value,
            description: descinput.value,
            date: dateinput.value
        };
        tasks.push(newTask);
    } else {
        tasks[editIndex].title = titleinput.value;
        tasks[editIndex].description = descinput.value;
        tasks[editIndex].date = dateinput.value;
    }

    formbox.style.display = "none";
    cardlist.style.display = "flex";
    show();
});

// Open Update Form
function editTask(index) {
    editIndex = index;
    formtitle.textContent = "Update";
    savebtn.textContent = "Update";
    idbox.style.display = "block";

    idinput.value = tasks[index].id;
    titleinput.value = tasks[index].title;
    descinput.value = tasks[index].description;
    dateinput.value = tasks[index].date;

    cardlist.style.display = "none";
    formbox.style.display = "block";
}


// using filter delete card
function deleteTask(index) {
    tasks = tasks.filter(function(item,i){
        return i !== index;
    })
    show();
}

// Cancel Form
cancelbtn.addEventListener("click", function() {
    formbox.style.display = "none";
    cardlist.style.display = "flex";
});

show(); 