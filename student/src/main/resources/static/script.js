const API_URL = "http://localhost:8082/students";

window.onload = loadStudents;

function loadStudents() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            let rows = "";
            data.forEach(s => {
                rows += `
                    <tr>
                        <td>${s.id}</td>
                        <td>${s.name}</td>
                        <td>${s.course}</td>
                        <td>
                            <button class="edit-btn" onclick="editStudent(${s.id}, '${s.name}', '${s.course}')">Edit</button>
                            <button class="delete-btn" onclick="deleteStudent(${s.id})">Delete</button>
                        </td>
                    </tr>`;
            });
            document.getElementById("studentTable").innerHTML = rows;
        });
}

function saveStudent() {
    const id = document.getElementById("studentId").value;
    const name = document.getElementById("name").value;
    const course = document.getElementById("course").value;

    if (name === "" || course === "") {
        alert("Please fill all fields");
        return;
    }

    const student = { name, course };

    if (id === "") {
        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        }).then(() => {
            loadStudents();
            showMessage("Student added successfully!");
        });
    } else {
        fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        }).then(() => {
            loadStudents();
            showMessage("Student updated successfully!");
        });
    }

    clearForm();
}

function editStudent(id, name, course) {
    document.getElementById("studentId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("course").value = course;
    //document.getElementById("formTitle").innerText = "Update Student Details";
    
}

function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        }).then(() => {
            loadStudents();
            showMessage("Student deleted successfully!");
        });
    }
}

function clearForm() {
    document.getElementById("studentId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
    
}

function showMessage(text) {
    const msg = document.getElementById("msg");
    msg.innerText = text;
    setTimeout(() => msg.innerText = "", 2000);
}
