const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const formMessage = document.getElementById('formMessage');

async function loadStudents() {
  try {
    const response = await fetch('/api/students');
    const result = await response.json();

    if (!result.success) {
      studentList.innerHTML = '<tr><td colspan="7">Unable to load students.</td></tr>';
      return;
    }

    if (result.data.length === 0) {
      studentList.innerHTML = '<tr><td colspan="7">No students registered yet.</td></tr>';
      return;
    }

    studentList.innerHTML = result.data
      .map((student, index) => {
        return `
          <tr>
            <td>${index + 1}</td>
            <td>${student.first_name} ${student.last_name}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.course}</td>
            <td>${student.date_of_birth}</td>
            <td>${new Date(student.created_at).toLocaleString()}</td>
          </tr>
        `;
      })
      .join('');
  } catch (error) {
    studentList.innerHTML = '<tr><td colspan="7">Error loading students.</td></tr>';
  }
}

function showMessage(text, type = 'success') {
  formMessage.textContent = text;
  formMessage.className = `message ${type}`;
}

studentForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = {
    first_name: document.getElementById('first_name').value,
    last_name: document.getElementById('last_name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    course: document.getElementById('course').value,
    date_of_birth: document.getElementById('date_of_birth').value,
  };

  try {
    const response = await fetch('/api/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (result.success) {
      showMessage(result.message, 'success');
      studentForm.reset();
      loadStudents();
    } else {
      showMessage(result.message || 'Registration failed.', 'error');
    }
  } catch (error) {
    showMessage('Unable to send registration request.', 'error');
  }
});

loadStudents();
