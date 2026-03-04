// ===============================
// GLOBAL DEMO DATA
// ===============================

let demoTeams = [
    { name: "Kurnool Kings", sport: "Cricket", skill: "Intermediate", location: "Kurnool", description: "Weekend cricket lovers!", members: 8 },
    { name: "Darga Strikers", sport: "Football", skill: "Advanced", location: "Darga Bazaar", description: "Serious football team.", members: 10 },
    { name: "Fort Warriors", sport: "Kabaddi", skill: "Beginner", location: "Kurnool Fort Area", description: "Kabaddi practice squad.", members: 7 }
];

let demoTurfs = [
    { name: "Green Arena", location: "Kurnool Fort Area", price: 300, owner: "Ramesh", phone: "9876543210" },
    { name: "City Turf", location: "Station Road", price: 450, owner: "Suresh", phone: "9123456780" },
    { name: "Oravakallu Sports Hub", location: "Oravakallu", price: 250, owner: "Naresh", phone: "9988776655" }
];

let demoProducts = [
    { name: "Cricket Bat", category: "Cricket", price: 1500 },
    { name: "Football", category: "Football", price: 800 },
    { name: "Kabaddi Mat", category: "Kabaddi", price: 2500 },
    { name: "Badminton Racket", category: "Badminton", price: 1200 }
];

let cart = [];

// ===============================
// NAVIGATION SWITCHING
// ===============================

document.querySelectorAll(".nav-btn").forEach(button => {
    button.addEventListener("click", function () {
        document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
        document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));

        document.getElementById(this.dataset.section).classList.add("active");
        this.classList.add("active");
    });
});

// ===============================
// PROFILE
// ===============================

document.getElementById("profileForm").addEventListener("submit", function (e) {
    e.preventDefault();

    document.getElementById("displayName").textContent = userName.value;
    document.getElementById("displaySport").textContent = userSport.value;
    document.getElementById("displaySkill").textContent = userSkill.value;
    document.getElementById("displayLocation").textContent = userLocation.value;
    document.getElementById("displayPhone").textContent = userPhone.value;

    document.querySelector(".profile-form").style.display = "none";
    document.getElementById("profileDisplay").style.display = "block";
});

function editProfile() {
    document.querySelector(".profile-form").style.display = "block";
    document.getElementById("profileDisplay").style.display = "none";
}

// ===============================
// TEAMS
// ===============================

function renderTeams() {
    const grid = document.getElementById("teamsGrid");
    grid.innerHTML = "";

    demoTeams.forEach(team => {
        grid.innerHTML += `
            <div class="team-card">
                <h4>${team.name}</h4>
                <p><strong>Sport:</strong> ${team.sport}</p>
                <p><strong>Skill:</strong> ${team.skill}</p>
                <p><strong>Location:</strong> ${team.location}</p>
                <p>${team.description}</p>
                <button class="btn btn-primary" onclick="joinTeam('${team.name}')">Join</button>
            </div>
        `;
    });
}

function createTeam() {
    let newTeam = {
        name: teamName.value,
        sport: teamSport.value,
        skill: teamSkillLevel.value,
        location: teamLocation.value,
        description: teamDescription.value,
        members: 1
    };

    demoTeams.push(newTeam);
    renderTeams();

    alert("Team Created Successfully!");
}

function joinTeam(name) {
    alert("Request sent to join " + name);
}

renderTeams();

// ===============================
// TURFS
// ===============================

function loadTurfs() {
    let select = document.getElementById("turfSelect");
    demoTurfs.forEach(turf => {
        let option = document.createElement("option");
        option.value = turf.name;
        option.textContent = `${turf.name} - ₹${turf.price}/hr`;
        select.appendChild(option);
    });
}

document.getElementById("turfSelect").addEventListener("change", function () {
    document.getElementById("bookingForm").style.display = "block";
});

function confirmBooking() {
    let selectedName = turfSelect.value;
    let turf = demoTurfs.find(t => t.name === selectedName);

    confirmTurfName.textContent = turf.name;
    confirmTurfLocation.textContent = turf.location;
    confirmTurfPrice.textContent = turf.price;
    confirmOwnerName.textContent = turf.owner;
    confirmOwnerPhone.textContent = turf.phone;

    confirmDate.textContent = bookingDate.value;
    confirmTime.textContent = bookingTime.value;
    confirmDuration.textContent = bookingDuration.value;

    let total = turf.price * bookingDuration.value;
    confirmTotalPrice.textContent = total;

    document.getElementById("bookingConfirmation").style.display = "block";
}

loadTurfs();

// ===============================
// MARKETPLACE
// ===============================

function renderProducts() {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = "";

    demoProducts.forEach(product => {
        grid.innerHTML += `
            <div class="product-card">
                <h4>${product.name}</h4>
                <p>₹${product.price}</p>
                <button class="btn btn-primary" onclick="addToCart('${product.name}')">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(name) {
    let product = demoProducts.find(p => p.name === name);
    cart.push(product);
    updateCart();
}

function updateCart() {
    let container = document.getElementById("cartItems");
    container.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        container.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
        total += item.price;
    });

    document.getElementById("cartTotal").textContent = total;
    document.getElementById("checkoutBtn").style.display = cart.length ? "block" : "none";
}

function checkout() {
    alert("Checkout Successful!");
    cart = [];
    updateCart();
}

renderProducts();

// ===============================
// CHAT
// ===============================

function sendMessage() {
    let input = document.getElementById("chatInput");
    let msg = input.value.trim();

    if (msg === "") return;

    let chatBox = document.getElementById("chatMessages");

    chatBox.innerHTML += `
        <div class="chat-message">
            <strong>You:</strong> ${msg}
        </div>
    `;

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}