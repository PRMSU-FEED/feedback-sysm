let suggestions = [];
let isAdmin = false;


document.getElementById("feedbackForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const category = document.getElementById("category").value;
  const message = document.getElementById("message").value;
  const timestamp = new Date().toLocaleString();

  if (category && message) {
    suggestions.push({ category, message, timestamp });
    alert("Feedback submitted successfully!");
    document.getElementById("feedbackForm").reset();
    if (isAdmin) renderSuggestions();
  }
});


function loginAdmin() {
  const username = document.getElementById("adminUsername").value;
  const password = document.getElementById("adminPassword").value;

  if (username === "adminBADC" && password === "bea202504") {
    isAdmin = true;
    document.getElementById("recentSection").classList.remove("hidden");
    alert("Admin logged in successfully!");
    renderSuggestions();
  } else {
    alert("Invalid username or password!");
  }
}


function logoutAdmin() {
  isAdmin = false;
  document.getElementById("recentSection").classList.add("hidden");
  alert("Admin logged out!");
}


function renderSuggestions() {
  const tableBody = document.getElementById("suggestionTable");
  tableBody.innerHTML = "";

  suggestions.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.category}</td>
      <td>${item.message}</td>
      <td>${item.timestamp}</td>
      <td><button onclick="deleteSuggestion(${index})">Delete</button></td>
    `;
    tableBody.appendChild(row);
  });
}

function deleteSuggestion(index) {
  suggestions.splice(index, 1);
  renderSuggestions();
}


function clearAll() {
  suggestions = [];
  renderSuggestions();
}
