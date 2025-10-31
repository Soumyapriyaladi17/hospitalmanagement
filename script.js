// Store data using localStorage for page-to-page sharing
let patients = JSON.parse(localStorage.getItem('patients')) || [];
let appointments = JSON.parse(localStorage.getItem('appointments')) || [];

// Patient Registration
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('patientName').value;
    const email = document.getElementById('patientEmail').value;
    patients.push({ name, email });
    localStorage.setItem('patients', JSON.stringify(patients));
    document.getElementById('registerMsg').textContent = "Registration Successful!";
    registerForm.reset();
  });
}

// Appointment Booking
const appointmentForm = document.getElementById('appointmentForm');
if (appointmentForm) {
  appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const doctor = document.getElementById('doctorName').value;
    const date = document.getElementById('appointmentDate').value;
    appointments.push({ doctor, date });
    localStorage.setItem('appointments', JSON.stringify(appointments));
    document.getElementById('appointmentMsg').textContent = 
      "Appointment booked successfully! Notification sent to doctor.";
    appointmentForm.reset();
  });
}

// View Doctors and Patients
const viewDataBtn = document.getElementById('viewDataBtn');
if (viewDataBtn) {
  viewDataBtn.addEventListener('click', () => {
    let patients = JSON.parse(localStorage.getItem('patients')) || [];
    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    let html = "<h4>Patients:</h4><ul>";
    patients.forEach(p => html += `<li>${p.name} (${p.email})</li>`);
    html += "</ul><h4>Appointments:</h4><ul>";
    appointments.forEach(a => html += `<li>Dr. ${a.doctor} on ${a.date}</li>`);
    html += "</ul>";
    document.getElementById('dataDisplay').innerHTML = html;
  });
}

// View Bill
const viewBillBtn = document.getElementById('viewBillBtn');
if (viewBillBtn) {
  viewBillBtn.addEventListener('click', () => {
    const bill = { consultation: 500, lab: 300, total: 800 };
    document.getElementById('billDisplay').innerHTML = `
      <p>Consultation Fee: ₹${bill.consultation}</p>
      <p>Lab Fee: ₹${bill.lab}</p>
      <strong>Total: ₹${bill.total}</strong>
    `;
  });
}
