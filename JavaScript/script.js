const loadBtn = document.getElementById("loadBtn");
const tableBody = document.getElementById("tableBody");
const dataTable = document.getElementById("dataTable");
const loadingText = document.getElementById("loadingText");

loadBtn.addEventListener("click", fetchData);

function fetchData() {
    loadingText.classList.remove("hidden");
    dataTable.classList.add("hidden");
    tableBody.innerHTML = "";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => {
            data.forEach(user => {
                const row = `
                    <tr>
                        <td>${user.id}</td>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>${user.address.city}</td>
                    </tr>
                `;
                tableBody.innerHTML += row;
            });

            loadingText.classList.add("hidden");
            dataTable.classList.remove("hidden");
        })
        .catch(error => {
            loadingText.innerText = "Error loading data!";
            console.error("Error:", error);
        });
}