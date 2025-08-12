// ✅ CSRF token helper
function getCSRFToken() {
    return document.querySelector('meta[name="csrf-token"]').getAttribute("content");
}

//  Create child form for a house
function createAddChildForm(houseId) {
    const form = document.createElement("form");
    form.classList.add("mt-2");

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Child Name";
    nameInput.required = true;
    nameInput.classList.add("form-control", "mb-1");

    const ageInput = document.createElement("input");
    ageInput.type = "number";
    ageInput.placeholder = "Child Age";
    ageInput.required = true;
    ageInput.classList.add("form-control", "mb-1");

    const addButton = document.createElement("button");
    addButton.type = "submit";
    addButton.textContent = "Add Child";
    addButton.classList.add("btn", "btn-primary", "btn-sm");

    form.appendChild(nameInput);
    form.appendChild(ageInput);
    form.appendChild(addButton);

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        addChild(houseId, nameInput.value, ageInput.value);
        form.reset();
    });

    return form;
}

//  Add child to backend
function addChild(houseId, name, age) {
    fetch('http://127.0.0.1:8000/children/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCSRFToken()
        },
        body: JSON.stringify({
            name: name,
            age: age,
            house: houseId
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to add child");
        }
        return response.json();
    })
    .then(data => {
        alert("Child added successfully!");
        loadHouses(); // 👈 This makes the new child appear immediately
    })
    .catch(error => {
        console.error("Error adding child:", error);
        alert("Failed to add child");
    });
}


//  Load houses with children
function loadHouses() {
    fetch("http://127.0.0.1:8000/houses/")
        .then(response => response.json())
        .then(houses => {
            // 1. Get filter/search/sort values
            const searchText = document.getElementById("searchInput").value.trim().toLowerCase();
            const selectedVillage = document.getElementById("villageFilter").value;
            const sortOption = document.getElementById("sortOption").value;

            // 2. Fill village dropdown dynamically (only first time)
            const villageFilter = document.getElementById("villageFilter");
            if (villageFilter.options.length === 1) {
                const uniqueVillages = [...new Set(houses.map(h => h.village))];
                uniqueVillages.forEach(v => {
                    const opt = document.createElement("option");
                    opt.value = v;
                    opt.textContent = v;
                    villageFilter.appendChild(opt);
                });
            }

            // 3. Filter by search text
            houses = houses.filter(h => {
                const houseText = `${h.house_number} ${h.father_name} ${h.mother_name}`.toLowerCase();
                const childMatch = h.children.some(c => c.name.toLowerCase().includes(searchText));
                return (
                    houseText.includes(searchText) || childMatch || searchText === ""
                );
            });

            // 4. Filter by village
            if (selectedVillage) {
                houses = houses.filter(h => h.village === selectedVillage);
            }

            // 5. Sorting
            houses.sort((a, b) => {
                switch (sortOption) {
                    case "house_number_asc": return a.house_number.localeCompare(b.house_number);
                    case "house_number_desc": return b.house_number.localeCompare(a.house_number);
                    case "father_name_asc": return a.father_name.localeCompare(b.father_name);
                    case "father_name_desc": return b.father_name.localeCompare(a.father_name);
                    case "mother_name_asc": return a.mother_name.localeCompare(b.mother_name);
                    case "mother_name_desc": return b.mother_name.localeCompare(a.mother_name);
                    default: return 0;
                }
            });

            // 6. Render table
            const houseList = document.getElementById("houseList");
            houseList.innerHTML = "";

            houses.forEach(h => {
                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${h.id}</td>
                    <td>${h.house_number}</td>
                    <td>${h.village}</td>
                    <td>${h.phone_number}</td>
                    <td>${h.father_name}</td>
                    <td>${h.father_age}</td>
                    <td>${h.mother_name}</td>
                    <td>${h.mother_age}</td>
                `;

                // Children table
                const childrenCell = document.createElement("td");
                if (h.children.length > 0) {
                    const childTable = document.createElement("table");
                    childTable.classList.add("table", "table-sm", "table-bordered", "mb-0");

                    childTable.innerHTML = "<thead><tr><th>Name</th><th>Age</th><th>Actions</th></tr></thead>";
                    const tbody = document.createElement("tbody");

                    h.children.forEach(child => {
                        const childRow = document.createElement("tr");
                        childRow.innerHTML = `
                            <td>${child.name}</td>
                            <td>${child.age}</td>
                            <td>
                                <button class='btn btn-sm btn-primary' onclick='editChild(${child.id}, "${child.name}", ${child.age})'>Edit</button>
                                <button class='btn btn-sm btn-danger' onclick='deleteChild(${child.id})'>Delete</button>
                            </td>
                        `;
                        tbody.appendChild(childRow);
                    });

                    childTable.appendChild(tbody);
                    childrenCell.appendChild(childTable);
                } else {
                    childrenCell.innerHTML = "<em>No children</em>";
                }

                // Add child form
                const addChildSection = document.createElement("div");
                addChildSection.innerHTML = `<strong>Add Child:</strong>`;
                addChildSection.appendChild(createAddChildForm(h.id));
                childrenCell.appendChild(addChildSection);

                row.appendChild(childrenCell);

                // House actions
                const actionsCell = document.createElement("td");
                actionsCell.innerHTML = `
                    <button class='btn btn-warning btn-sm' onclick='editHouse(${h.id})'>PUT</button>
                    <button class='btn btn-danger btn-sm' onclick='deleteHouse(${h.id})'>Delete</button>
                `;
                row.appendChild(actionsCell);

                houseList.appendChild(row);
            });
        })
        .catch(error => console.error("Error loading houses:", error));
}


//  Edit house
function editHouse(id) {
    fetch(`http://127.0.0.1:8000/houses/${id}/`)
        .then(res => res.json())
        .then(house => {
            document.getElementById("houseNumber").value = house.house_number;
            document.getElementById("village").value = house.village;
            document.getElementById("phoneNumber").value = house.phone_number;
            document.getElementById("fatherName").value = house.father_name;
            document.getElementById("fatherAge").value = house.father_age;
            document.getElementById("motherName").value = house.mother_name;
            document.getElementById("motherAge").value = house.mother_age;

            document.getElementById("addHouseForm").setAttribute("data-edit-id", id);
        });
}

// ✅ Delete house
function deleteHouse(id) {
    fetch(`http://127.0.0.1:8000/houses/${id}/`, {
        method: "DELETE",
        headers: { "X-CSRFToken": getCSRFToken() }
    })
    .then(response => {
        if (response.status === 204) {
            alert("House deleted");
            loadHouses();
        } else {
            throw new Error("Delete failed");
        }
    })
    .catch(error => alert("Error deleting house: " + error));
}

//  Add/Edit house form submit
document.getElementById("addHouseForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const newHouse = {
        house_number: document.getElementById("houseNumber").value,
        village: document.getElementById("village").value,
        phone_number: document.getElementById("phoneNumber").value,
        father_name: document.getElementById("fatherName").value,
        father_age: parseInt(document.getElementById("fatherAge").value),
        mother_name: document.getElementById("motherName").value,
        mother_age: parseInt(document.getElementById("motherAge").value)
    };

    const id = document.getElementById("addHouseForm").getAttribute("data-edit-id");
    const method = id ? "PUT" : "POST";
    const url = id 
        ? `http://127.0.0.1:8000/houses/${id}/` 
        : "http://127.0.0.1:8000/houses/";

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCSRFToken()
        },
        body: JSON.stringify(newHouse)
    })
    .then(res => res.json())
    .then(data => {
        console.log("House saved:", data);
        loadHouses();
        document.getElementById("addHouseForm").reset();
        document.getElementById("addHouseForm").removeAttribute("data-edit-id");
    })
    .catch(error => console.error("Error saving house:", error));
});

// Initial load
loadHouses();







function editChild(childId, currentName, currentAge) {
  var newName = prompt("Enter new child name:", currentName);
  if (newName === null) return; // user canceled

  var newAge = prompt("Enter new child age:", currentAge);
  if (newAge === null) return;

  fetch(`http://127.0.0.1:8000/children/${childId}/`, {
    method: "PATCH", // PATCH instead of PUT
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
      name: newName,
      age: parseInt(newAge)
    })
  })
  .then(response => {
    if (!response.ok) {
      throw new Error("Failed to update child");
    }
    return response.json();
  })
  .then(() => {
    alert("Child updated successfully");
    loadHouses(); // refresh data
  })
  .catch(error => {
    console.error("Error updating child:", error);
    alert("Failed to update child");
  });
}





function deleteChild(childId) {
    if (!confirm("Are you sure you want to delete this child?")) return;

    fetch(`http://127.0.0.1:8000/children/${childId}/`, {
        method: "DELETE",
        headers: {
            "X-CSRFToken": getCSRFToken()
        }
    })
    .then(response => {
        if (response.ok) {
            alert("Child deleted successfully");
            loadHouses(); // Refresh list
        } else {
            throw new Error("Failed to delete child");
        }
    })
    .catch(error => {
        console.error("Error deleting child:", error);
        alert("Failed to delete child");
    });
}
