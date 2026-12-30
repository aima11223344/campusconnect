const API_URL = "https://jsonplaceholder.typicode.com/users";
let users = [];

const list = document.querySelector("#user-list");
const statusText = document.querySelector("#status");

function render(users) {
    list.innerHTML = "";

    for (const user of users) {
        const li = document.createElement("li");
        li.textContent = user.name + " - " + user.email;
        list.append(li);
    }
}
async function loadUsers() {
    statusText.textContent = "Loading...";
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("HTTP " + response.status);
        users = await response.json();
        statusText.textContent = "";
        render(users);
    } catch (error) {
        statusText.textContent = "Error: " + error.message;
    }
}

loadUsers();
const search = document.querySelector("#search");

search.addEventListener("input", () => {
    const text = search.value.toLowerCase();

    const found = users.filter(u =>
        u.name.toLowerCase().includes(text)
    );

    render(found);

    statusText.textContent =
        found.length === 0 ? "No users found." : "";
});