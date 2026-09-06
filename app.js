// ================================
// EMPLOYEE DATA
// ================================

let employees = [
    {
        id: "EMP-001",
        name: "Ali Ahmed",
        email: "ali@gmail.com",
        phone: "03001234567",
        department: "IT",
        position: "Web Developer",
        salary: 80000,
        joiningDate: "2025-01-15",
        status: "Active"
    },
    {
        id: "EMP-002",
        name: "Sara Khan",
        email: "sara@gmail.com",
        phone: "03011234567",
        department: "HR",
        position: "HR Manager",
        salary: 70000,
        joiningDate: "2024-08-10",
        status: "Active"
    },
    {
        id: "EMP-003",
        name: "Ahmed Raza",
        email: "ahmed@gmail.com",
        phone: "03121234567",
        department: "Finance",
        position: "Accountant",
        salary: 65000,
        joiningDate: "2023-05-20",
        status: "Inactive"
    }
];


// ================================
// SELECT ELEMENTS
// ================================

const loginPage = document.getElementById("loginPage");
const appContainer = document.getElementById("appContainer");

const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");

const employeeTableBody = document.getElementById("employeeTableBody");

const totalEmployees = document.getElementById("totalEmployees");
const activeEmployees = document.getElementById("activeEmployees");
const inactiveEmployees = document.getElementById("inactiveEmployees");
const totalDepartments = document.getElementById("totalDepartments");

const employeeModal = document.getElementById("employeeModal");
const viewModal = document.getElementById("viewModal");
const deleteModal = document.getElementById("deleteModal");

const employeeForm = document.getElementById("employeeForm");

const addEmployeeBtn = document.getElementById("addEmployeeBtn");
const closeEmployeeModal = document.getElementById("closeEmployeeModal");
const cancelEmployeeBtn = document.getElementById("cancelEmployeeBtn");

const searchEmployee = document.getElementById("searchEmployee");

const modalTitle = document.getElementById("modalTitle");
const saveEmployeeBtn = document.getElementById("saveEmployeeBtn");

const closeViewModal = document.getElementById("closeViewModal");
const closeDetailsBtn = document.getElementById("closeDetailsBtn");

const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

const logoutBtn = document.getElementById("logoutBtn");
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector(".sidebar");


// ================================
// VARIABLES
// ================================

// Edit ke liye employee ID
let editingEmployeeId = null;

// Delete ke liye employee ID
let deletingEmployeeId = null;


// ================================
// LOGIN
// ================================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let email = loginEmail.value.trim();
    let password = loginPassword.value.trim();

    let isValid = true;

    // Clear errors
    document.getElementById("loginEmailError").innerText = "";
    document.getElementById("loginPasswordError").innerText = "";


    // Email validation
    if (email === "") {

        document.getElementById("loginEmailError").innerText =
            "Email is required";

        isValid = false;

    }


    // Password validation
    if (password === "") {

        document.getElementById("loginPasswordError").innerText =
            "Password is required";

        isValid = false;

    }


    // Login successful
    if (isValid) {

        loginPage.style.display = "none";

        appContainer.style.display = "flex";

        renderEmployees();

        updateDashboard();

    }

});


// ================================
// LOGOUT
// ================================

logoutBtn.addEventListener("click", function () {

    appContainer.style.display = "none";

    loginPage.style.display = "flex";

    loginForm.reset();

});


// ================================
// RENDER EMPLOYEES
// ================================

function renderEmployees(employeeList = employees) {

    employeeTableBody.innerHTML = "";

    // Agar employee nahi hai
    if (employeeList.length === 0) {

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align:center;">
                    No employees found
                </td>
            </tr>
        `;

        return;
    }


    employeeList.forEach(function (employee) {

        let statusClass =
            employee.status === "Active"
                ? "active"
                : "inactive";


        let row = document.createElement("tr");


        row.innerHTML = `

            <td>${employee.id}</td>

            <td>${employee.name}</td>

            <td>${employee.email}</td>

            <td>${employee.phone}</td>

            <td>${employee.department}</td>

            <td>${employee.position}</td>

            <td>Rs. ${Number(employee.salary).toLocaleString()}</td>

            <td>${employee.joiningDate}</td>

            <td>
                <span class="status ${statusClass}">
                    ${employee.status}
                </span>
            </td>

            <td>

                <div class="action-buttons">

                    <button
                        class="action-btn view-btn"
                        onclick="viewEmployee('${employee.id}')"
                        title="View">

                        <i class="fa-solid fa-eye"></i>

                    </button>


                    <button
                        class="action-btn edit-btn"
                        onclick="editEmployee('${employee.id}')"
                        title="Edit">

                        <i class="fa-solid fa-pen"></i>

                    </button>


                    <button
                        class="action-btn delete-action-btn"
                        onclick="openDeleteModal('${employee.id}')"
                        title="Delete">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </td>

        `;


        employeeTableBody.appendChild(row);

    });

}


// ================================
// UPDATE DASHBOARD
// ================================

function updateDashboard() {

    // Total Employees
    totalEmployees.innerText = employees.length;


    // Active Employees
    let active = employees.filter(function (employee) {

        return employee.status === "Active";

    });


    activeEmployees.innerText = active.length;


    // Inactive Employees
    let inactive = employees.filter(function (employee) {

        return employee.status === "Inactive";

    });


    inactiveEmployees.innerText = inactive.length;


    // Total Unique Departments
    let departments = [];

    employees.forEach(function (employee) {

        if (!departments.includes(employee.department)) {

            departments.push(employee.department);

        }

    });


    totalDepartments.innerText = departments.length;

}


// ================================
// OPEN ADD EMPLOYEE MODAL
// ================================

addEmployeeBtn.addEventListener("click", function () {

    editingEmployeeId = null;

    modalTitle.innerText = "Add Employee";

    saveEmployeeBtn.innerText = "Save Employee";

    employeeForm.reset();

    clearFormErrors();

    employeeModal.classList.add("active");

});


// ================================
// CLOSE EMPLOYEE MODAL
// ================================

function closeEmployeeForm() {

    employeeModal.classList.remove("active");

    employeeForm.reset();

    clearFormErrors();

    editingEmployeeId = null;

}


closeEmployeeModal.addEventListener("click", closeEmployeeForm);

cancelEmployeeBtn.addEventListener("click", closeEmployeeForm);


// ================================
// FORM VALIDATION
// ================================

function clearFormErrors() {

    document.getElementById("employeeIdError").innerText = "";
    document.getElementById("fullNameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("phoneError").innerText = "";
    document.getElementById("departmentError").innerText = "";
    document.getElementById("positionError").innerText = "";
    document.getElementById("salaryError").innerText = "";
    document.getElementById("joiningDateError").innerText = "";

}


function validateEmployeeForm() {

    clearFormErrors();

    let isValid = true;

    let id = document.getElementById("employeeId").value.trim();

    let name = document.getElementById("fullName").value.trim();

    let email = document.getElementById("email").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let department = document.getElementById("department").value;

    let position = document.getElementById("position").value.trim();

    let salary = document.getElementById("salary").value;

    let joiningDate = document.getElementById("joiningDate").value;


    // Employee ID
    if (id === "") {

        document.getElementById("employeeIdError").innerText =
            "Employee ID is required";

        isValid = false;

    }


    // Unique Employee ID
    let duplicateEmployee = employees.find(function (employee) {

        return employee.id.toLowerCase() === id.toLowerCase()
            && employee.id !== editingEmployeeId;

    });


    if (duplicateEmployee) {

        document.getElementById("employeeIdError").innerText =
            "Employee ID already exists";

        isValid = false;

    }


    // Full Name
    if (name === "") {

        document.getElementById("fullNameError").innerText =
            "Full name is required";

        isValid = false;

    }


    // Email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        document.getElementById("emailError").innerText =
            "Email is required";

        isValid = false;

    } else if (!emailPattern.test(email)) {

        document.getElementById("emailError").innerText =
            "Please enter a valid email";

        isValid = false;

    }


    // Phone
    if (phone === "") {

        document.getElementById("phoneError").innerText =
            "Phone number is required";

        isValid = false;

    }


    // Department
    if (department === "") {

        document.getElementById("departmentError").innerText =
            "Please select a department";

        isValid = false;

    }


    // Position
    if (position === "") {

        document.getElementById("positionError").innerText =
            "Position is required";

        isValid = false;

    }


    // Salary
    if (salary === "") {

        document.getElementById("salaryError").innerText =
            "Salary is required";

        isValid = false;

    } else if (isNaN(salary) || Number(salary) <= 0) {

        document.getElementById("salaryError").innerText =
            "Please enter a valid salary";

        isValid = false;

    }


    // Joining Date
    if (joiningDate === "") {

        document.getElementById("joiningDateError").innerText =
            "Joining date is required";

        isValid = false;

    }


    return isValid;

}


// ================================
// ADD / UPDATE EMPLOYEE
// ================================

employeeForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Validation
    if (!validateEmployeeForm()) {

        return;

    }


    let selectedStatus =
        document.querySelector('input[name="status"]:checked').value;


    let employeeData = {

        id: document.getElementById("employeeId").value.trim(),

        name: document.getElementById("fullName").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        department: document.getElementById("department").value,

        position: document.getElementById("position").value.trim(),

        salary: Number(document.getElementById("salary").value),

        joiningDate: document.getElementById("joiningDate").value,

        status: selectedStatus

    };


    // =====================
    // EDIT EMPLOYEE
    // =====================

    if (editingEmployeeId !== null) {

        let employeeIndex = employees.findIndex(function (employee) {

            return employee.id === editingEmployeeId;

        });


        employees[employeeIndex] = employeeData;


    } else {

        // =====================
        // ADD EMPLOYEE
        // =====================

        employees.push(employeeData);

    }


    renderEmployees();

    updateDashboard();

    closeEmployeeForm();

});


// ================================
// EDIT EMPLOYEE
// ================================

function editEmployee(id) {

    let employee = employees.find(function (employee) {

        return employee.id === id;

    });


    if (!employee) {

        return;

    }


    editingEmployeeId = id;


    modalTitle.innerText = "Edit Employee";

    saveEmployeeBtn.innerText = "Update Employee";


    // Fill form with existing data

    document.getElementById("employeeId").value =
        employee.id;

    document.getElementById("fullName").value =
        employee.name;

    document.getElementById("email").value =
        employee.email;

    document.getElementById("phone").value =
        employee.phone;

    document.getElementById("department").value =
        employee.department;

    document.getElementById("position").value =
        employee.position;

    document.getElementById("salary").value =
        employee.salary;

    document.getElementById("joiningDate").value =
        employee.joiningDate;


    // Status

    document.querySelector(
        `input[name="status"][value="${employee.status}"]`
    ).checked = true;


    clearFormErrors();

    employeeModal.classList.add("active");

}


// ================================
// VIEW EMPLOYEE
// ================================

function viewEmployee(id) {

    let employee = employees.find(function (employee) {

        return employee.id === id;

    });


    if (!employee) {

        return;

    }


    const employeeDetails =
        document.getElementById("employeeDetails");


    employeeDetails.innerHTML = `

        <div class="detail-item">

            <h4>Employee ID</h4>

            <p>${employee.id}</p>

        </div>


        <div class="detail-item">

            <h4>Full Name</h4>

            <p>${employee.name}</p>

        </div>


        <div class="detail-item">

            <h4>Email</h4>

            <p>${employee.email}</p>

        </div>


        <div class="detail-item">

            <h4>Phone</h4>

            <p>${employee.phone}</p>

        </div>


        <div class="detail-item">

            <h4>Department</h4>

            <p>${employee.department}</p>

        </div>


        <div class="detail-item">

            <h4>Position</h4>

            <p>${employee.position}</p>

        </div>


        <div class="detail-item">

            <h4>Salary</h4>

            <p>Rs. ${Number(employee.salary).toLocaleString()}</p>

        </div>


        <div class="detail-item">

            <h4>Joining Date</h4>

            <p>${employee.joiningDate}</p>

        </div>


        <div class="detail-item">

            <h4>Status</h4>

            <p>${employee.status}</p>

        </div>

    `;


    viewModal.classList.add("active");

}


// ================================
// CLOSE VIEW MODAL
// ================================

function closeViewEmployee() {

    viewModal.classList.remove("active");

}


closeViewModal.addEventListener(
    "click",
    closeViewEmployee
);


closeDetailsBtn.addEventListener(
    "click",
    closeViewEmployee
);


// ================================
// OPEN DELETE MODAL
// ================================

function openDeleteModal(id) {

    deletingEmployeeId = id;

    deleteModal.classList.add("active");

}


// ================================
// CANCEL DELETE
// ================================

cancelDeleteBtn.addEventListener("click", function () {

    deletingEmployeeId = null;

    deleteModal.classList.remove("active");

});


// ================================
// CONFIRM DELETE
// ================================

confirmDeleteBtn.addEventListener("click", function () {

    if (deletingEmployeeId === null) {

        return;

    }


    employees = employees.filter(function (employee) {

        return employee.id !== deletingEmployeeId;

    });


    renderEmployees();

    updateDashboard();


    deletingEmployeeId = null;

    deleteModal.classList.remove("active");

});


// ================================
// SEARCH EMPLOYEE
// ================================

searchEmployee.addEventListener("input", function () {

    let searchValue =
        searchEmployee.value.toLowerCase().trim();


    let filteredEmployees = employees.filter(function (employee) {

        return (

            employee.id.toLowerCase().includes(searchValue)

            ||

            employee.name.toLowerCase().includes(searchValue)

            ||

            employee.email.toLowerCase().includes(searchValue)

            ||

            employee.department.toLowerCase().includes(searchValue)

        );

    });


    renderEmployees(filteredEmployees);

});


// ================================
// MOBILE SIDEBAR
// ================================

menuBtn.addEventListener("click", function () {

    sidebar.classList.toggle("active");

});


// ================================
// CLOSE MODAL ON OUTSIDE CLICK
// ================================

window.addEventListener("click", function (event) {

    if (event.target === employeeModal) {

        closeEmployeeForm();

    }


    if (event.target === viewModal) {

        closeViewEmployee();

    }


    if (event.target === deleteModal) {

        deletingEmployeeId = null;

        deleteModal.classList.remove("active");

    }

});         