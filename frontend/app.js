const API = "http://localhost:5000/api";

// LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch(`${API}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      alert("Login successful");
      window.location.href = "dashboard.html";
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.error(error);
    alert("Error logging in");
  }
}

// REGISTER
async function register() {
  const name = document.getElementById("name")?.value;
  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;

  try {
    const res = await fetch(`${API}/users/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    alert(data.message);

    if (res.status === 201) {
      window.location.href = "index.html";
    }

  } catch (error) {
    console.error(error);
    alert("Error registering");
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}

// GET TOKEN
function getToken() {
  return localStorage.getItem("token");
}

// CREATE EVENT
async function createNewEvent() {
  const token = getToken();

  const data = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    location: document.getElementById("location").value,
    category: document.getElementById("category").value,
    price: document.getElementById("price").value,
  };

  const res = await fetch(`${API}/events/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token,
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  alert(result.message);

  loadEvents();
  loadMyRegistrations();
}

// LOAD EVENTS
async function loadEvents() {
  const token = getToken();

  const res = await fetch(`${API}/events`, {
    headers: {
      "Authorization": "Bearer " + token,
    },
  });

  const data = await res.json();

  const container = document.getElementById("events");
  container.innerHTML = "";

  data.events.forEach(event => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h4>${event.title}</h4>
      <p>${event.description}</p>
      <p>${event.location}</p>
      <button onclick="registerEvent(${event.id})">Register</button>
      <hr/>
    `;

    container.appendChild(div);
  });
}

// REGISTER FOR EVENT
async function registerEvent(eventId) {
  const token = getToken();

  const res = await fetch(`${API}/registrations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token,
    },
    body: JSON.stringify({ eventId }),
  });

  const data = await res.json();
  alert(data.message);
}

async function loadMyRegistrations() {
  const token = getToken();

  const res = await fetch(`${API}/registrations/my`, {
    headers: {
      "Authorization": "Bearer " + token,
    },
  });

  const data = await res.json();

  const container = document.getElementById("myRegistrations");
  container.innerHTML = "";

  data.registrations.forEach(event => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h4>${event.title}</h4>
      <p>${event.description}</p>
      <p>${event.location}</p>
      <p>Tickets: ${event.ticket_count}</p>
      <hr/>
    `;

    container.appendChild(div);
  });
}

// LOAD EVENTS ON PAGE LOAD
if (window.location.pathname.includes("dashboard.html")) {
  loadEvents();
  loadMyRegistrations();
}