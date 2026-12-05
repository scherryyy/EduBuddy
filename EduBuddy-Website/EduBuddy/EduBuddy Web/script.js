
// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

console.log("EduBuddy website is ready!");

// BOOKING SYSTEM
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const booking = {
    id: Date.now(),
    studentName: document.getElementById("studentName").value,
    guardianContact: document.getElementById("guardianContact").value,
    level: document.getElementById("level").value,
    subject: document.getElementById("subject").value,
    classFormat: document.getElementById("classFormat").value,
    preferredTutor: document.getElementById("preferredTutor").value,
    package: document.getElementById("package").value,
    classDate: document.getElementById("classDate").value,
    learningGoals: document.getElementById("learningGoals").value,
    status: "Pending"
  };

  const bookings = JSON.parse(localStorage.getItem("edubuddyBookings")) || [];

  bookings.push(booking);

  localStorage.setItem("edubuddyBookings", JSON.stringify(bookings));

  document.getElementById("bookingMessage").textContent =
    "Your booking request has been submitted successfully!";

  document.getElementById("bookingMessage").style.color = "#287a4b";

  bookingForm.reset();
});

// ADMIN DASHBOARD
function displayBookings() {
  const bookings = JSON.parse(localStorage.getItem("edubuddyBookings")) || [];
  const bookingList = document.getElementById("bookingList");

  if (!bookingList) return;

  document.getElementById("totalBookings").textContent = bookings.length;

  document.getElementById("pendingBookings").textContent =
    bookings.filter(item => item.status === "Pending").length;

  document.getElementById("approvedBookings").textContent =
    bookings.filter(item => item.status === "Approved").length;

  if (bookings.length === 0) {
    bookingList.innerHTML = "<p>No booking requests yet.</p>";
    return;
  }

  bookingList.innerHTML = bookings.map(item => `
    <div class="booking-item">
      <h3>${item.studentName}</h3>
      <p><strong>Contact:</strong> ${item.guardianContact}</p>
      <p><strong>Level:</strong> ${item.level}</p>
      <p><strong>Subject:</strong> ${item.subject}</p>
      <p><strong>Format:</strong> ${item.classFormat}</p>
      <p><strong>Tutor:</strong> ${item.preferredTutor}</p>
      <p><strong>Package:</strong> ${item.package}</p>
      <p><strong>Date:</strong> ${item.classDate}</p>
      <p><strong>Goals:</strong> ${item.learningGoals || "Not specified"}</p>
      <p><strong>Status:</strong> ${item.status}</p>

      <select onchange="updateBookingStatus(${item.id}, this.value)">
        <option value="Pending" ${item.status === "Pending" ? "selected" : ""}>Pending</option>
        <option value="Approved" ${item.status === "Approved" ? "selected" : ""}>Approved</option>
        <option value="Rejected" ${item.status === "Rejected" ? "selected" : ""}>Rejected</option>
      </select>

      <button onclick="deleteBooking(${item.id})">Delete Booking</button>
    </div>
  `).join("");
}

function updateBookingStatus(id, status) {
  const bookings = JSON.parse(localStorage.getItem("edubuddyBookings")) || [];

  const updatedBookings = bookings.map(item =>
    item.id === id ? { ...item, status } : item
  );

  localStorage.setItem("edubuddyBookings", JSON.stringify(updatedBookings));
  displayBookings();
}

function deleteBooking(id) {
  if (!confirm("Are you sure you want to delete this booking?")) return;

  const bookings = JSON.parse(localStorage.getItem("edubuddyBookings")) || [];

  const updatedBookings = bookings.filter(item => item.id !== id);

  localStorage.setItem("edubuddyBookings", JSON.stringify(updatedBookings));
  displayBookings();
}

// LOAD DASHBOARD
displayBookings();


// ADMIN LOGIN SYSTEM
const adminLoginForm = document.getElementById("adminLoginForm");
const adminLoginSection = document.getElementById("adminLogin");
const adminDashboard = document.getElementById("admin");
const adminLoginMessage = document.getElementById("adminLoginMessage");
const adminLogout = document.getElementById("adminLogout");

const DEMO_ADMIN_PASSWORD = "PrincesSera";

adminLoginForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const enteredPassword = document.getElementById("adminPassword").value;

  if (enteredPassword === DEMO_ADMIN_PASSWORD) {
    adminLoginSection.hidden = true;
    adminDashboard.hidden = false;

    adminLoginForm.reset();
    displayBookings();

    adminDashboard.scrollIntoView({ behavior: "smooth" });
  } else {
    adminLoginMessage.textContent = "Incorrect password. Please try again.";
    adminLoginMessage.style.color = "#c0392b";
  }
});

// ADMIN LOGOUT
adminLogout.addEventListener("click", function() {
  adminDashboard.hidden = true;
  adminLoginSection.hidden = false;

  adminLoginMessage.textContent = "";
  adminLoginSection.scrollIntoView({ behavior: "smooth" });
});

// STUDENT LOGIN SYSTEM
const studentLoginForm = document.getElementById("studentLoginForm");
const studentLoginSection = document.getElementById("studentLogin");
const studentDashboard = document.getElementById("studentDashboard");
const studentLoginMessage = document.getElementById("studentLoginMessage");
const studentLogout = document.getElementById("studentLogout");

const DEMO_STUDENT_PASSWORD = "buddies";

studentLoginForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const studentName = document.getElementById("studentNameLogin").value.trim();
  const enteredPassword = document.getElementById("studentPassword").value;

  if (enteredPassword === DEMO_STUDENT_PASSWORD) {
    document.getElementById("welcomeStudent").textContent = studentName;

    studentLoginSection.hidden = true;
    studentDashboard.hidden = false;

    studentLoginForm.reset();
    displayStudentReports();
    studentDashboard.scrollIntoView({ behavior: "smooth" });
  } else {
    studentLoginMessage.textContent = "Incorrect password. Please try again.";
    studentLoginMessage.style.color = "#c0392b";
  }
});

// STUDENT LOGOUT
studentLogout.addEventListener("click", function() {
  studentDashboard.hidden = true;
  studentLoginSection.hidden = false;

  studentLoginMessage.textContent = "";
  studentLoginSection.scrollIntoView({ behavior: "smooth" });
});


// PARENT LOGIN SYSTEM
const parentLoginForm = document.getElementById("parentLoginForm");
const parentLoginSection = document.getElementById("parentLogin");
const parentDashboard = document.getElementById("parentDashboard");
const parentLoginMessage = document.getElementById("parentLoginMessage");
const parentLogout = document.getElementById("parentLogout");

const DEMO_PARENT_PASSWORD = "parent";

parentLoginForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const parentName = document.getElementById("parentName").value.trim();
  const enteredPassword = document.getElementById("parentPassword").value;

  if (enteredPassword === DEMO_PARENT_PASSWORD) {
    document.getElementById("welcomeParent").textContent = parentName;

    parentLoginSection.hidden = true;
    parentDashboard.hidden = false;

    parentLoginForm.reset();
    displayParentReports();
    parentDashboard.scrollIntoView({ behavior: "smooth" });
  } else {
    parentLoginMessage.textContent = "Incorrect password. Please try again.";
    parentLoginMessage.style.color = "#c0392b";
  }
});

// PARENT LOGOUT
parentLogout.addEventListener("click", function() {
  parentDashboard.hidden = true;
  parentLoginSection.hidden = false;

  parentLoginMessage.textContent = "";
  parentLoginSection.scrollIntoView({ behavior: "smooth" });
});
// TUTOR LOGIN SYSTEM
const tutorLoginForm = document.getElementById("tutorLoginForm");
const tutorLoginSection = document.getElementById("tutorLogin");
const tutorDashboard = document.getElementById("tutorDashboard");
const tutorLoginMessage = document.getElementById("tutorLoginMessage");
const tutorLogout = document.getElementById("tutorLogout");

const DEMO_TUTOR_PASSWORD = "tutor";

tutorLoginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const tutorName = document.getElementById("tutorName").value.trim();
    const enteredPassword = document.getElementById("tutorPassword").value;

    if (enteredPassword === DEMO_TUTOR_PASSWORD) {
        document.getElementById("welcomeTutor").textContent = tutorName;

        tutorLoginSection.hidden = true;
        tutorDashboard.hidden = false;

        tutorLoginForm.reset();
        tutorDashboard.scrollIntoView({ behavior: "smooth" });
    } else {
        tutorLoginMessage.textContent = "Incorrect password. Please try again.";
        tutorLoginMessage.style.color = "#c0392b";
    }
});

// TUTOR LOGOUT
tutorLogout.addEventListener("click", function() {
    tutorDashboard.hidden = true;
    tutorLoginSection.hidden = false;
    tutorLoginMessage.textContent = "";

    tutorLoginSection.scrollIntoView({ behavior: "smooth" });
});
// TUTOR ATTENDANCE SYSTEM
const attendanceForm = document.getElementById("attendanceForm");
const attendanceMessage = document.getElementById("attendanceMessage");
const attendanceRecords = document.getElementById("attendanceRecords");

let tutorAttendance = JSON.parse(localStorage.getItem("tutorAttendance")) || [];

function displayAttendance() {
    attendanceRecords.innerHTML = "";

    tutorAttendance.forEach(function(record) {
        const item = document.createElement("p");

        item.textContent = `${record.student} - ${record.status} (${record.date})`;

        attendanceRecords.appendChild(item);
    });
}

attendanceForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = document.getElementById("attendanceStudent").value;
    const status = document.getElementById("attendanceStatus").value;
    const date = new Date().toLocaleDateString();

    tutorAttendance.push({
        student: student,
        status: status,
        date: date
    });

    localStorage.setItem("tutorAttendance", JSON.stringify(tutorAttendance));

    attendanceMessage.textContent = "Attendance recorded successfully!";
    attendanceMessage.style.color = "green";

    attendanceForm.reset();
    displayAttendance();
});

displayAttendance();
// TUTOR PROGRESS REPORT SYSTEM
const progressForm = document.getElementById("progressForm");
const progressMessage = document.getElementById("progressMessage");
const progressRecords = document.getElementById("progressRecords");

let studentProgress = JSON.parse(localStorage.getItem("studentProgress")) || [];

function displayProgress() {
    progressRecords.innerHTML = "<h4>Submitted Reports</h4>";

    studentProgress.forEach(function(report) {
        const item = document.createElement("div");
        item.className = "booking-item";

        const heading = document.createElement("h4");
        heading.textContent = report.student + " - " + report.subject;

        const mark = document.createElement("p");
        mark.textContent = "Progress: " + report.mark + "%";

        const feedback = document.createElement("p");
        feedback.textContent = "Feedback: " + report.feedback;

        const date = document.createElement("small");
        date.textContent = report.date;

        item.append(heading, mark, feedback, date);
        progressRecords.appendChild(item);
    });
}

progressForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const report = {
        student: document.getElementById("progressStudent").value,
        subject: document.getElementById("progressSubject").value,
        mark: document.getElementById("progressMark").value,
        feedback: document.getElementById("progressFeedback").value.trim(),
        date: new Date().toLocaleDateString()
    };

    studentProgress.push(report);

    localStorage.setItem("studentProgress", JSON.stringify(studentProgress));

    progressMessage.textContent = "Student progress report submitted successfully!";
    progressMessage.style.color = "green";

    progressForm.reset();
    displayProgress();
});

displayProgress();
// DISPLAY REPORTS IN STUDENT PORTAL
const studentProgressReports = document.getElementById("studentProgressReports");

function displayStudentReports() {
    if (!studentProgressReports) return;

    const reports = JSON.parse(localStorage.getItem("studentProgress")) || [];

    studentProgressReports.innerHTML = "";

    const studentName = document.getElementById("studentNameLogin").value.trim();

    const studentReports = reports.filter(function(report) {
        return report.student.toLowerCase() === studentName.toLowerCase();
    });

    if (studentReports.length === 0) {
        studentProgressReports.textContent = "No academic reports available yet.";
        return;
    }

    studentReports.forEach(function(report) {
        const item = document.createElement("div");
        item.className = "booking-item";

        const heading = document.createElement("h4");
        heading.textContent = report.subject;

        const mark = document.createElement("p");
        mark.textContent = "Progress: " + report.mark + "%";

        const feedback = document.createElement("p");
        feedback.textContent = "Tutor Feedback: " + report.feedback;

        item.append(heading, mark, feedback);
        studentProgressReports.appendChild(item);
    });
}
// DISPLAY REPORTS IN PARENT PORTAL
const parentProgressReports = document.getElementById("parentProgressReports");

function displayParentReports() {
    if (!parentProgressReports) return;

    const reports = JSON.parse(localStorage.getItem("studentProgress")) || [];

    parentProgressReports.innerHTML = "";

    reports.forEach(function(report) {
        const item = document.createElement("div");
        item.className = "booking-item";

        const heading = document.createElement("h4");
        heading.textContent = report.student + " - " + report.subject;

        const mark = document.createElement("p");
        mark.textContent = "Progress: " + report.mark + "%";

        const feedback = document.createElement("p");
        feedback.textContent = "Tutor Feedback: " + report.feedback;

        item.append(heading, mark, feedback);
        parentProgressReports.appendChild(item);
    });

    if (reports.length === 0) {
        parentProgressReports.textContent = "No reports available yet.";
    }
}