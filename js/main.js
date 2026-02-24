import { fetchUsers } from "./api.js";
import { renderUsers } from "./ui.js";

const status = document.getElementById("status");
const reloadBtn = document.getElementById("reloadBtn");
const searchInput = document.getElementById("searchInput");
const toggleThemeBtn = document.getElementById("toggleTheme");

let allUsers = [];

const loadUsers = async () => {
  try {
    status.textContent = "Loading users...";
    allUsers = await fetchUsers();
    renderUsers(allUsers);
    status.textContent = "Users loaded successfully!";
  } catch (error) {
    status.textContent = "Failed to load users.";
  }
};

reloadBtn.addEventListener("click", loadUsers);

// Search filter
searchInput.addEventListener("input", (e) => {
  const searchValue = e.target.value.toLowerCase();

  const filteredUsers = allUsers.filter((user) =>
    user.name.toLowerCase().includes(searchValue),
  );

  renderUsers(filteredUsers);
});

// Theme toggle
toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

loadUsers();
