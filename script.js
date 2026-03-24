const API_URL = "http://localhost:8081/api/employees";

// Show message
function showMessage(msg) {
    document.getElementById("message").innerText = msg;
}

// Clear form
function clearForm() {
    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("department").value = "";
    document.getElementById("salary").value = "";
}

// Get form data (FIXED)
function getFormData() {
    return {
        name: document.getElementById("name").value.trim(),
        department: document.getElementById("department").value.trim(),
        salary: document.getElementById("salary").value
    };
}

// ADD EMPLOYEE
function addEmployee() {

    const emp = getFormData();

    // Frontend validation
    if (!emp.name || !emp.department || emp.salary < 1000) {
        showMessage("Please enter valid data (Salary > 1000)");
        return;
    }

    if (!confirm("Are you sure you want to add this employee?")) return;

    fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(emp)
    })
    .then(res => res.json())
    .then(data => {
        if (data.message) {
            showMessage(data.message); // backend error
        } else {
            showMessage("Employee Added Successfully!");
            clearForm();
            loadEmployees();
        }
    });
}

// UPDATE EMPLOYEE
function updateEmployee() {

    const id = document.getElementById("id").value;
    const emp = getFormData();

    if (!id) {
        showMessage("Please enter ID for update");
        return;
    }

    if (!confirm("Are you sure you want to update this employee?")) return;

    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(emp)
    })
    .then(res => res.json())
    .then(data => {
        if (data.message) {
            showMessage(data.message);
        } else {
            showMessage("Employee Updated Successfully!");
            clearForm();
            loadEmployees();
        }
    });
}

// DELETE EMPLOYEE
function deleteEmployee(id) {

    if (!confirm("Are you sure you want to delete this employee?")) return;

    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        showMessage("Employee Deleted Successfully!");
        loadEmployees();
    });
}

// EDIT (AUTO FILL FORM)
function editEmployee(id, nameVal, dept, sal) {
    document.getElementById("id").value = id;
    document.getElementById("name").value = nameVal;
    document.getElementById("department").value = dept;
    document.getElementById("salary").value = sal;
}

// LOAD ALL EMPLOYEES
function loadEmployees() {
    fetch(API_URL)
    .then(res => res.json())
    .then(data => {
        const table = document.getElementById("employeeTable");
        table.innerHTML = "";

        data.forEach(emp => {
            table.innerHTML += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.department}</td>
                <td>₹${emp.salary}</td>
                <td>
                    <button onclick="editEmployee(${emp.id},'${emp.name}','${emp.department}',${emp.salary})">Edit</button>
                    <button onclick="deleteEmployee(${emp.id})">Delete</button>
                </td>
            </tr>`;
        });
    });
}

// GET EMPLOYEE BY ID
function getEmployeeById() {
    const id = document.getElementById("searchId").value;

    if (!id) {
        showMessage("Please enter ID to search");
        return;
    }

    fetch(`${API_URL}/${id}`)
    .then(res => res.json())
    .then(data => {
        if (data.message) {
            document.getElementById("searchResult").innerText = data.message;
        } else {
            document.getElementById("searchResult").innerText =
                `ID: ${data.id}, Name: ${data.name}, Dept: ${data.department}, Salary: ₹${data.salary}`;
        }
    });
}

// Load data initially
loadEmployees();