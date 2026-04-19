class SchoolAdmissionSystem {
    constructor() {
        this.students = [];
        this.form = document.getElementById('registrationForm');
        this.tableBody = document.getElementById('userTableBody');
        this.errorOutput = document.getElementById('errorOutput');
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');

        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleAdmission(e));
        this.searchBtn.addEventListener('click', () => this.handleSearch());
    }

    handleAdmission(e) {
        e.preventDefault();
        this.errorOutput.innerText = "";

        const name = document.getElementById('name').value;
        const standard = document.getElementById('standard').value;
        const email = document.getElementById('email').value;
        const admissionNo = document.getElementById('admissionNo').value;
        const gender = document.querySelector('input[name="gender"]:checked').value;

        // Validation: Exactly 10 digits
        const digitPattern = /^\d{10}$/;
        if (!digitPattern.test(admissionNo)) {
            this.errorOutput.innerText = "Admission Number must be exactly 10 digits.";
            return;
        }

        const newStudent = { name, standard, email, admissionNo, gender };
        this.students.push(newStudent);

        this.renderTable(this.students);
        this.form.reset();
    }

   handleSearch() {
    const term = this.searchInput.value.trim().toLowerCase();
    
    // 1. If search box is empty, show nothing below
    if (term === "") {
        this.renderTable([]); 
        return;
    }

    // 2. Filter students based on the search term
    const filtered = this.students.filter(s => 
        s.name.toLowerCase().includes(term)
    );

    // 3. Render the results
    this.renderTable(filtered, true); // Added 'true' to indicate a search was performed
}

renderTable(dataList, isSearching = false) {
    this.tableBody.innerHTML = '';

    // If a search was performed but no matches were found
    if (isSearching && dataList.length === 0) {
        this.tableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; color: #d32f2f; font-weight: bold;">
                    No name found
                </td>
            </tr>
        `;
        return;
    }

    // Standard rendering of the list
    dataList.forEach(student => {
        const row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.standard}</td>
                <td>${student.email}</td>
                <td>${student.admissionNo}</td>
                <td>${student.gender}</td>
            </tr>
        `;
        this.tableBody.innerHTML += row;
    });
}
}

// Start application
document.addEventListener('DOMContentLoaded', () => {
    new SchoolAdmissionSystem();
});

