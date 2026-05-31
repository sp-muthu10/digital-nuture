
console.log("Welcome to the Community Portal");

window.onload = () => {
    alert("Community Portal Loaded Successfully");
};

// Event Data
const events = [
    {
        name:"Music Fest",
        category:"Music",
        seats:20,
        upcoming:true
    },
    {
        name:"Workshop",
        category:"Education",
        seats:15,
        upcoming:true
    },
    {
        name:"Sports Meet",
        category:"Sports",
        seats:10,
        upcoming:true
    }
];

// Display Events
const container =
document.querySelector("#eventContainer");

function displayEvents(eventArray){

    if(!container) return;

    container.innerHTML="";

    eventArray.forEach(event => {

        const card =
        document.createElement("div");

        card.className="eventCard";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>Category: ${event.category}</p>
            <p>Seats: ${event.seats}</p>
            <button onclick="registerUser('${event.name}')">
                Register
            </button>
        `;

        container.appendChild(card);
    });
}

// Register User
function registerUser(eventName){

    try{

        const event =
        events.find(
            e => e.name === eventName
        );

        if(event.seats <= 0){
            throw new Error("No Seats Available");
        }

        event.seats--;

        alert(
            `Registered for ${event.name}`
        );

        displayEvents(events);

    }
    catch(error){
        alert(error.message);
    }
}

// Filter Events
const categoryFilter =
document.querySelector("#categoryFilter");

if(categoryFilter){

    categoryFilter.onchange = function(){

        const filtered =
        events.filter(
            event =>
            event.category === this.value
        );

        displayEvents(filtered);
    };
}

// Search Events
const searchBox =
document.querySelector("#searchBox");

if(searchBox){

    searchBox.addEventListener(
        "keydown",
        function(){

            const keyword =
            this.value.toLowerCase();

            const result =
            events.filter(
                event =>
                event.name
                .toLowerCase()
                .includes(keyword)
            );

            displayEvents(result);
        }
    );
}

// Form Validation
function validateForm(event){

    event.preventDefault();

    const form =
    document.forms["registrationForm"];

    const name =
    form.elements["name"].value;

    const email =
    form.elements["email"].value;

    let error = "";

    if(name === ""){
        error += "Name Required<br>";
    }

    if(email === ""){
        error += "Email Required<br>";
    }

    document.getElementById(
        "formErrors"
    ).innerHTML = error;

    if(error === ""){
        alert(
            "Registration Submitted"
        );
    }
}

// Load Events
displayEvents(events);
