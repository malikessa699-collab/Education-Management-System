/* ============================================================
   Education Management System - Admin Panel JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {

  // ===== Sample Data =====
  const sampleData = {
    students: [
      { id: 'STU-2024-001', name: 'Alice Johnson', email: 'alice@example.com', course: 'Computer Science', year: '3rd Year', status: 'Active', phone: '+92 300 1234567', address: '123 Main St, Karachi', dob: '2002-05-15', gender: 'Female', enrollmentDate: '2022-09-01', guardian: 'Robert Johnson', guardianPhone: '+92 300 9876543' },
      { id: 'STU-2024-002', name: 'Bob Smith', email: 'bob@example.com', course: 'Business Administration', year: '2nd Year', status: 'Active', phone: '+92 301 2345678', address: '456 Oak Ave, Lahore', dob: '2003-08-22', gender: 'Male', enrollmentDate: '2023-09-01', guardian: 'Sarah Smith', guardianPhone: '+92 301 8765432' },
      { id: 'STU-2024-003', name: 'Carol Williams', email: 'carol@example.com', course: 'Electrical Engineering', year: '4th Year', status: 'Active', phone: '+92 302 3456789', address: '789 Pine Rd, Islamabad', dob: '2001-11-10', gender: 'Female', enrollmentDate: '2021-09-01', guardian: 'David Williams', guardianPhone: '+92 302 7654321' },
      { id: 'STU-2024-004', name: 'David Brown', email: 'david@example.com', course: 'Medicine', year: '1st Year', status: 'Active', phone: '+92 303 4567890', address: '321 Elm St, Karachi', dob: '2004-02-28', gender: 'Male', enrollmentDate: '2024-09-01', guardian: 'Emily Brown', guardianPhone: '+92 303 6543210' },
      { id: 'STU-2024-005', name: 'Eva Martinez', email: 'eva@example.com', course: 'Computer Science', year: '3rd Year', status: 'Inactive', phone: '+92 304 5678901', address: '654 Birch Ln, Lahore', dob: '2002-07-05', gender: 'Female', enrollmentDate: '2022-09-01', guardian: 'Michael Martinez', guardianPhone: '+92 304 5432109' },
      { id: 'STU-2024-006', name: 'Frank Garcia', email: 'frank@example.com', course: 'Business Administration', year: '2nd Year', status: 'Active', phone: '+92 305 6789012', address: '987 Cedar Ct, Islamabad', dob: '2003-12-18', gender: 'Male', enrollmentDate: '2023-09-01', guardian: 'Lisa Garcia', guardianPhone: '+92 305 4321098' },
      { id: 'STU-2024-007', name: 'Grace Lee', email: 'grace@example.com', course: 'Psychology', year: '1st Year', status: 'Active', phone: '+92 306 7890123', address: '147 Walnut Dr, Karachi', dob: '2004-04-09', gender: 'Female', enrollmentDate: '2024-09-01', guardian: 'James Lee', guardianPhone: '+92 306 3210987' },
      { id: 'STU-2024-008', name: 'Henry Wilson', email: 'henry@example.com', course: 'Electrical Engineering', year: '4th Year', status: 'Graduated', phone: '+92 307 8901234', address: '258 Spruce Way, Lahore', dob: '2001-09-30', gender: 'Male', enrollmentDate: '2021-09-01', guardian: 'Nancy Wilson', guardianPhone: '+92 307 2109876' }
    ],
    courses: [
      { id: 'CS101', name: 'Introduction to Programming', dept: 'Computer Science', instructor: 'Dr. Ahmed Khan', credits: 3, students: 45, duration: '16 weeks', status: 'Active', fee: 25000, schedule: 'Mon/Wed 10:00-11:30' },
      { id: 'CS201', name: 'Data Structures & Algorithms', dept: 'Computer Science', instructor: 'Dr. Sarah Ali', credits: 4, students: 38, duration: '16 weeks', status: 'Active', fee: 30000, schedule: 'Tue/Thu 14:00-15:30' },
      { id: 'BA101', name: 'Principles of Management', dept: 'Business Admin', instructor: 'Prof. Imran Rashid', credits: 3, students: 52, duration: '16 weeks', status: 'Active', fee: 22000, schedule: 'Mon/Wed 08:30-10:00' },
      { id: 'EE101', name: 'Circuit Analysis', dept: 'Electrical Eng.', instructor: 'Dr. Omar Farooq', credits: 4, students: 30, duration: '16 weeks', status: 'Active', fee: 28000, schedule: 'Tue/Thu 10:00-11:30' },
      { id: 'MED101', name: 'Human Anatomy', dept: 'Medicine', instructor: 'Dr. Ayesha Khan', credits: 5, students: 25, duration: '20 weeks', status: 'Active', fee: 35000, schedule: 'Mon/Wed/Fri 09:00-10:30' },
      { id: 'PSY101', name: 'Introduction to Psychology', dept: 'Psychology', instructor: 'Dr. Fatima Hussain', credits: 3, students: 60, duration: '16 weeks', status: 'Active', fee: 20000, schedule: 'Tue/Thu 16:00-17:30' },
      { id: 'CS301', name: 'Database Systems', dept: 'Computer Science', instructor: 'Dr. Ahmed Khan', credits: 3, students: 35, duration: '16 weeks', status: 'Inactive', fee: 25000, schedule: 'Wed/Fri 11:00-12:30' },
      { id: 'BA201', name: 'Financial Accounting', dept: 'Business Admin', instructor: 'Prof. Imran Rashid', credits: 3, students: 48, duration: '16 weeks', status: 'Active', fee: 24000, schedule: 'Mon/Wed 14:00-15:30' }
    ],
    faculty: [
      { id: 'FAC-001', name: 'Dr. Ahmed Khan', email: 'ahmed.khan@edumanage.com', dept: 'Computer Science', position: 'Professor', phone: '+92 300 1112233', joinDate: '2019-08-15', courses: 3, status: 'Active', qualification: 'PhD Computer Science' },
      { id: 'FAC-002', name: 'Dr. Sarah Ali', email: 'sarah.ali@edumanage.com', dept: 'Computer Science', position: 'Associate Professor', phone: '+92 300 2223344', joinDate: '2020-09-01', courses: 2, status: 'Active', qualification: 'PhD Data Science' },
      { id: 'FAC-003', name: 'Prof. Imran Rashid', email: 'imran.rashid@edumanage.com', dept: 'Business Admin', position: 'Professor', phone: '+92 300 3334455', joinDate: '2018-01-10', courses: 4, status: 'Active', qualification: 'PhD Business Administration' },
      { id: 'FAC-004', name: 'Dr. Omar Farooq', email: 'omar.farooq@edumanage.com', dept: 'Electrical Eng.', position: 'Associate Professor', phone: '+92 300 4445566', joinDate: '2021-03-20', courses: 2, status: 'Active', qualification: 'PhD Electrical Engineering' },
      { id: 'FAC-005', name: 'Dr. Ayesha Khan', email: 'ayesha.khan@edumanage.com', dept: 'Medicine', position: 'Professor', phone: '+92 300 5556677', joinDate: '2017-06-01', courses: 2, status: 'Active', qualification: 'MD, PhD Medicine' },
      { id: 'FAC-006', name: 'Dr. Fatima Hussain', email: 'fatima.hussain@edumanage.com', dept: 'Psychology', position: 'Assistant Professor', phone: '+92 300 6667788', joinDate: '2022-08-15', courses: 3, status: 'On Leave', qualification: 'PhD Clinical Psychology' }
    ],
    admissions: [
      { id: 'ADM-2024-001', name: 'Zara Malik', program: 'Computer Science', appliedDate: '2024-06-15', status: 'Pending', email: 'zara.malik@email.com', phone: '+92 310 1112233', qualifications: 'A-Levels (AAA)', previousSchool: 'Karachi Grammar School' },
      { id: 'ADM-2024-002', name: 'Ali Raza', program: 'Business Administration', appliedDate: '2024-06-18', status: 'Reviewed', email: 'ali.raza@email.com', phone: '+92 310 2223344', qualifications: 'F.Sc (85%)', previousSchool: 'Lahore College' },
      { id: 'ADM-2024-003', name: 'Sara Khan', program: 'Medicine', appliedDate: '2024-06-20', status: 'Shortlisted', email: 'sara.khan@email.com', phone: '+92 310 3334455', qualifications: 'A-Levels (A*AA)', previousSchool: 'Beaconhouse Islamabad' },
      { id: 'ADM-2024-004', name: 'Usman Ahmed', program: 'Electrical Engineering', appliedDate: '2024-06-22', status: 'Pending', email: 'usman.ahmed@email.com', phone: '+92 310 4445566', qualifications: 'F.Sc (82%)', previousSchool: 'Punjab College' },
      { id: 'ADM-2024-005', name: 'Fatima Noor', program: 'Computer Science', appliedDate: '2024-06-25', status: 'Accepted', email: 'fatima.noor@email.com', phone: '+92 310 5556677', qualifications: 'A-Levels (AAB)', previousSchool: 'Lahore Grammar School' },
      { id: 'ADM-2024-006', name: 'Hassan Ali', program: 'Psychology', appliedDate: '2024-06-28', status: 'Rejected', email: 'hassan.ali@email.com', phone: '+92 310 6667788', qualifications: 'F.Sc (65%)', previousSchool: 'City College' }
    ],
    users: [
      { id: 'USR-001', name: 'Admin User', email: 'admin@edumanage.com', role: 'Super Admin', status: 'Active', lastLogin: '2024-07-28 09:15 AM', joined: '2024-01-01' },
      { id: 'USR-002', name: 'John Doe', email: 'john.doe@edumanage.com', role: 'Administrator', status: 'Active', lastLogin: '2024-07-27 14:30 PM', joined: '2024-02-15' },
      { id: 'USR-003', name: 'Jane Smith', email: 'jane.smith@edumanage.com', role: 'Registrar', status: 'Active', lastLogin: '2024-07-28 08:45 AM', joined: '2024-03-01' },
      { id: 'USR-004', name: 'Mike Johnson', email: 'mike.j@edumanage.com', role: 'Editor', status: 'Inactive', lastLogin: '2024-07-20 11:00 AM', joined: '2024-04-10' },
      { id: 'USR-005', name: 'Sarah Williams', email: 'sarah.w@edumanage.com', role: 'Viewer', status: 'Active', lastLogin: '2024-07-26 16:20 PM', joined: '2024-05-05' }
    ],
    recentActivity: [
      { text: 'New student application from <strong>Zara Malik</strong>', time: '5 minutes ago', type: 'blue' },
      { text: '<strong>Alice Johnson</strong> registered for CS301', time: '15 minutes ago', type: 'green' },
      { text: '<strong>Bob Smith</strong> fee payment received ($2,500)', time: '1 hour ago', type: 'yellow' },
      { text: '<strong>Carol Williams</strong> submitted final project', time: '2 hours ago', type: 'blue' },
      { text: 'Faculty meeting scheduled for <strong>Aug 5</strong>', time: '3 hours ago', type: 'gray' },
      { text: '<strong>Dr. Ahmed Khan</strong> uploaded course materials', time: '5 hours ago', type: 'green' },
      { text: 'System backup completed successfully', time: '6 hours ago', type: 'gray' },
      { text: '<strong>Eva Martinez</strong> account deactivated', time: '1 day ago', type: 'red' }
    ]
  };

  // ===== State =====
  let currentSection = 'dashboard';
  let currentStudentId = null;
  let currentCourseId = null;
  let currentFacultyId = null;
  let currentAdmissionId = null;
  let currentUserId = null;

  // ===== DOM Reference Cache =====
  const sections = document.querySelectorAll('.admin-section');
  const navLinks = document.querySelectorAll('.sidebar-nav a');
  const sidebar = document.querySelector('.dashboard-sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalContent = document.getElementById('modalContent');
  const pageTitle = document.getElementById('pageTitle');
  const notificationBell = document.getElementById('notificationBell');
  const notificationDot = document.getElementById('notificationDot');

  // ===== Navigation =====
  function navigateTo(sectionId) {
    currentSection = sectionId;

    // Update sections visibility
    sections.forEach(s => {
      s.classList.remove('active');
      if (s.id === sectionId + '-section') {
        s.classList.add('active');
      }
    });

    // Update nav links
    navLinks.forEach(a => {
      a.classList.remove('active');
      const href = a.getAttribute('href');
      if (href === '#' + sectionId) {
        a.classList.add('active');
      }
    });

    // Update page title
    const titles = {
      dashboard: 'Dashboard',
      students: 'Students Management',
      courses: 'Courses Management',
      faculty: 'Faculty Management',
      admissions: 'Admissions',
      users: 'System Users',
      settings: 'Settings'
    };
    if (pageTitle) pageTitle.textContent = titles[sectionId] || 'Dashboard';

    // Close mobile sidebar
    if (sidebar) sidebar.classList.remove('open');

    // Render section content if needed
    if (sectionId === 'students') renderStudentsTable();
    else if (sectionId === 'courses') renderCoursesTable();
    else if (sectionId === 'faculty') renderFacultyTable();
    else if (sectionId === 'admissions') renderAdmissionsTable();
    else if (sectionId === 'users') renderUsersTable();
  }

  // Handle sidebar nav clicks
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        navigateTo(href.substring(1));
      }
    });
  });

  // Mobile sidebar toggle
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', function() {
      sidebar.classList.toggle('open');
    });
  }

  // ===== Modal System =====
  function openModal(title, bodyHTML, footerHTML, modalClass) {
    if (!modalOverlay || !modalContent) return;
    modalOverlay.classList.add('active');
    modalContent.innerHTML = '';

    const modal = document.createElement('div');
    modal.className = 'modal' + (modalClass ? ' ' + modalClass : '');

    modal.innerHTML = `
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close" id="modalCloseBtn">&times;</button>
      </div>
      <div class="modal-body">${bodyHTML}</div>
      ${footerHTML ? `<div class="modal-footer">${footerHTML}</div>` : ''}
    `;

    modalContent.appendChild(modal);

    // Close button
    const closeBtn = modal.querySelector('#modalCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    // Close on overlay click
    modalOverlay.addEventListener('click', function(e) {
      if (e.target === this) closeModal();
    });
  }

  function closeModal() {
    if (modalOverlay) modalOverlay.classList.remove('active');
    if (modalContent) modalContent.innerHTML = '';
  }

  // ===== Toast System =====
  function showAdminToast(message, type) {
    // Reuse the existing toast system from main.js if available, otherwise create our own
    if (typeof window.showToast === 'function') {
      window.showToast(message, type);
    } else {
      // Fallback: alert
      alert(message);
    }
  }

  // ===== Student Management =====
  function renderStudentsTable(filteredData) {
    const tbody = document.getElementById('studentsTableBody');
    if (!tbody) return;
    const data = filteredData || sampleData.students;

    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">📋</div><h3>No Students Found</h3><p>Try adjusting your search or filter criteria.</p></div></td></tr>`;
      return;
    }

    tbody.innerHTML = data.map(s => `
      <tr>
        <td><span style="font-weight:600;color:var(--primary-600);font-size:0.85rem;">${s.id}</span></td>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="dashboard-avatar" style="width:32px;height:32px;font-size:0.75rem;background:var(--primary-100);color:var(--primary-700);">${s.name.charAt(0)}</div>
            <div>
              <div style="font-weight:500;font-size:0.9rem;">${s.name}</div>
              <div style="font-size:0.75rem;color:var(--secondary-400);">${s.email}</div>
            </div>
          </div>
        </td>
        <td style="font-size:0.85rem;">${s.course}</td>
        <td style="font-size:0.85rem;">${s.year}</td>
        <td><span class="badge ${s.status === 'Active' ? 'badge-success' : s.status === 'Inactive' ? 'badge-danger' : 'badge-info'}">${s.status}</span></td>
        <td style="font-size:0.85rem;">${s.phone}</td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-secondary" onclick="window.viewStudent('${s.id}')" title="View Details">👁️</button>
            <button class="btn btn-sm btn-primary" onclick="window.editStudent('${s.id}')" title="Edit">✏️</button>
            <button class="btn btn-sm btn-danger" onclick="window.deleteStudent('${s.id}')" title="Delete">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  // View Student
  window.viewStudent = function(id) {
    const student = sampleData.students.find(s => s.id === id);
    if (!student) return;
    openModal('Student Details - ' + student.id, `
      <div class="detail-grid">
        <div class="detail-row">
          <span class="detail-label">Full Name</span>
          <span class="detail-value">${student.name}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Email</span>
          <span class="detail-value">${student.email}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Phone</span>
          <span class="detail-value">${student.phone}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Date of Birth</span>
          <span class="detail-value">${student.dob}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Gender</span>
          <span class="detail-value">${student.gender}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Course</span>
          <span class="detail-value">${student.course}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Year</span>
          <span class="detail-value">${student.year}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Status</span>
          <span class="detail-value"><span class="badge ${student.status === 'Active' ? 'badge-success' : 'badge-danger'}">${student.status}</span></span>
        </div>
        <div class="detail-row full-width">
          <span class="detail-label">Address</span>
          <span class="detail-value">${student.address}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Enrollment Date</span>
          <span class="detail-value">${student.enrollmentDate}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Guardian</span>
          <span class="detail-value">${student.guardian}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Guardian Phone</span>
          <span class="detail-value">${student.guardianPhone}</span>
        </div>
      </div>
    `, `<button class="btn btn-secondary" onclick="closeModal()">Close</button>`);
  };

  // Edit Student (open form modal)
  window.editStudent = function(id) {
    const student = sampleData.students.find(s => s.id === id);
    if (!student) return;
    const isNew = false;
    openModal((isNew ? 'Add' : 'Edit') + ' Student', `
      <form id="studentForm" onsubmit="return false;">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input type="text" class="form-input" value="${student.name}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" class="form-input" value="${student.email}" required>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Phone</label>
            <input type="text" class="form-input" value="${student.phone}">
          </div>
          <div class="form-group">
            <label class="form-label">Date of Birth</label>
            <input type="date" class="form-input" value="${student.dob}">
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Course</label>
            <select class="form-select">
              <option ${student.course === 'Computer Science' ? 'selected' : ''}>Computer Science</option>
              <option ${student.course === 'Business Administration' ? 'selected' : ''}>Business Administration</option>
              <option ${student.course === 'Electrical Engineering' ? 'selected' : ''}>Electrical Engineering</option>
              <option ${student.course === 'Medicine' ? 'selected' : ''}>Medicine</option>
              <option ${student.course === 'Psychology' ? 'selected' : ''}>Psychology</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Year</label>
            <select class="form-select">
              <option ${student.year === '1st Year' ? 'selected' : ''}>1st Year</option>
              <option ${student.year === '2nd Year' ? 'selected' : ''}>2nd Year</option>
              <option ${student.year === '3rd Year' ? 'selected' : ''}>3rd Year</option>
              <option ${student.year === '4th Year' ? 'selected' : ''}>4th Year</option>
            </select>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Status</label>
            <select class="form-select">
              <option ${student.status === 'Active' ? 'selected' : ''}>Active</option>
              <option ${student.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
              <option ${student.status === 'Graduated' ? 'selected' : ''}>Graduated</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Gender</label>
            <select class="form-select">
              <option ${student.gender === 'Male' ? 'selected' : ''}>Male</option>
              <option ${student.gender === 'Female' ? 'selected' : ''}>Female</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Address</label>
          <textarea class="form-textarea" rows="2">${student.address}</textarea>
        </div>
      </form>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="showAdminToast('Student updated successfully!', 'success'); closeModal();">Save Changes</button>
    `, 'modal-lg');
  };

  // Add Student
  window.addStudent = function() {
    const emptyStudent = { id: 'STU-NEW', name: '', email: '', phone: '', dob: '', course: 'Computer Science', year: '1st Year', status: 'Active', gender: 'Male', address: '' };
    const student = emptyStudent;
    openModal('Add New Student', `
      <form id="studentForm" onsubmit="return false;">
        <div class="form-group">
          <label class="form-label">Full Name <span style="color:var(--danger);">*</span></label>
          <input type="text" class="form-input" placeholder="Enter full name" required>
        </div>
        <div class="form-group">
          <label class="form-label">Email <span style="color:var(--danger);">*</span></label>
          <input type="email" class="form-input" placeholder="Enter email address" required>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Phone</label>
            <input type="text" class="form-input" placeholder="+92 300 1234567">
          </div>
          <div class="form-group">
            <label class="form-label">Date of Birth</label>
            <input type="date" class="form-input">
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Course</label>
            <select class="form-select">
              <option>Computer Science</option>
              <option>Business Administration</option>
              <option>Electrical Engineering</option>
              <option>Medicine</option>
              <option>Psychology</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Year</label>
            <select class="form-select">
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Address</label>
          <textarea class="form-textarea" rows="2" placeholder="Enter address"></textarea>
        </div>
      </form>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="showAdminToast('Student added successfully!', 'success'); closeModal();">Add Student</button>
    `, 'modal-lg');
  };

  // Delete Student
  window.deleteStudent = function(id) {
    const student = sampleData.students.find(s => s.id === id);
    if (!student) return;
    openModal('Confirm Delete', `
      <div style="text-align:center;padding:10px 0;">
        <div style="font-size:3rem;margin-bottom:16px;">⚠️</div>
        <h3 style="margin-bottom:8px;">Delete Student</h3>
        <p style="color:var(--secondary-500);margin-bottom:4px;">Are you sure you want to delete <strong>${student.name}</strong>?</p>
        <p style="color:var(--secondary-400);font-size:0.85rem;">This action cannot be undone.</p>
      </div>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-danger" onclick="showAdminToast('${student.name} has been deleted.', 'warning'); closeModal();">Delete</button>
    `, 'modal-sm');
  };

  // ===== Course Management =====
  function renderCoursesTable(filteredData) {
    const tbody = document.getElementById('coursesTableBody');
    if (!tbody) return;
    const data = filteredData || sampleData.courses;

    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">📚</div><h3>No Courses Found</h3><p>Try adjusting your search or filter criteria.</p></div></td></tr>`;
      return;
    }

    tbody.innerHTML = data.map(c => `
      <tr>
        <td><span style="font-weight:600;color:var(--primary-600);font-size:0.85rem;">${c.id}</span></td>
        <td>
          <div style="font-weight:500;font-size:0.9rem;">${c.name}</div>
          <div style="font-size:0.75rem;color:var(--secondary-400);">${c.dept}</div>
        </td>
        <td style="font-size:0.85rem;">${c.instructor}</td>
        <td style="font-size:0.85rem;">${c.credits} Cr</td>
        <td style="font-size:0.85rem;">${c.students}</td>
        <td><span class="badge ${c.status === 'Active' ? 'badge-success' : 'badge-danger'}">${c.status}</span></td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-secondary" onclick="window.viewCourse('${c.id}')" title="View">👁️</button>
            <button class="btn btn-sm btn-primary" onclick="window.editCourse('${c.id}')" title="Edit">✏️</button>
            <button class="btn btn-sm btn-danger" onclick="window.deleteCourse('${c.id}')" title="Delete">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  window.viewCourse = function(id) {
    const course = sampleData.courses.find(c => c.id === id);
    if (!course) return;
    openModal('Course Details - ' + course.id, `
      <div class="detail-grid">
        <div class="detail-row">
          <span class="detail-label">Course Name</span>
          <span class="detail-value">${course.name}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Department</span>
          <span class="detail-value">${course.dept}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Instructor</span>
          <span class="detail-value">${course.instructor}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Credits</span>
          <span class="detail-value">${course.credits}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Students Enrolled</span>
          <span class="detail-value">${course.students}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Duration</span>
          <span class="detail-value">${course.duration}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Fee</span>
          <span class="detail-value">Rs. ${course.fee.toLocaleString()}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Schedule</span>
          <span class="detail-value">${course.schedule}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Status</span>
          <span class="detail-value"><span class="badge ${course.status === 'Active' ? 'badge-success' : 'badge-danger'}">${course.status}</span></span>
        </div>
      </div>
    `, `<button class="btn btn-secondary" onclick="closeModal()">Close</button>`);
  };

  window.editCourse = function(id) {
    const course = sampleData.courses.find(c => c.id === id);
    if (!course) return;
    openModal('Edit Course', `
      <form onsubmit="return false;">
        <div class="form-group">
          <label class="form-label">Course Name</label>
          <input type="text" class="form-input" value="${course.name}">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Department</label>
            <input type="text" class="form-input" value="${course.dept}">
          </div>
          <div class="form-group">
            <label class="form-label">Instructor</label>
            <input type="text" class="form-input" value="${course.instructor}">
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Credits</label>
            <input type="number" class="form-input" value="${course.credits}">
          </div>
          <div class="form-group">
            <label class="form-label">Fee (Rs.)</label>
            <input type="number" class="form-input" value="${course.fee}">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Schedule</label>
          <input type="text" class="form-input" value="${course.schedule}">
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select class="form-select">
            <option ${course.status === 'Active' ? 'selected' : ''}>Active</option>
            <option ${course.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
          </select>
        </div>
      </form>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="showAdminToast('Course updated successfully!', 'success'); closeModal();">Save Changes</button>
    `);
  };

  window.addCourse = function() {
    openModal('Add New Course', `
      <form onsubmit="return false;">
        <div class="form-group">
          <label class="form-label">Course Code <span style="color:var(--danger);">*</span></label>
          <input type="text" class="form-input" placeholder="e.g. CS401" required>
        </div>
        <div class="form-group">
          <label class="form-label">Course Name <span style="color:var(--danger);">*</span></label>
          <input type="text" class="form-input" placeholder="Enter course name" required>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Department</label>
            <select class="form-select">
              <option>Computer Science</option>
              <option>Business Administration</option>
              <option>Electrical Engineering</option>
              <option>Medicine</option>
              <option>Psychology</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Instructor</label>
            <input type="text" class="form-input" placeholder="Instructor name">
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Credits</label>
            <input type="number" class="form-input" placeholder="3">
          </div>
          <div class="form-group">
            <label class="form-label">Fee (Rs.)</label>
            <input type="number" class="form-input" placeholder="25000">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Schedule</label>
          <input type="text" class="form-input" placeholder="e.g. Mon/Wed 10:00-11:30">
        </div>
      </form>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="showAdminToast('Course added successfully!', 'success'); closeModal();">Add Course</button>
    `);
  };

  window.deleteCourse = function(id) {
    const course = sampleData.courses.find(c => c.id === id);
    if (!course) return;
    openModal('Confirm Delete', `
      <div style="text-align:center;padding:10px 0;">
        <div style="font-size:3rem;margin-bottom:16px;">⚠️</div>
        <h3 style="margin-bottom:8px;">Delete Course</h3>
        <p style="color:var(--secondary-500);">Are you sure you want to delete <strong>${course.name}</strong>?</p>
      </div>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-danger" onclick="showAdminToast('${course.name} deleted.', 'warning'); closeModal();">Delete</button>
    `, 'modal-sm');
  };

  // ===== Faculty Management =====
  function renderFacultyTable(filteredData) {
    const tbody = document.getElementById('facultyTableBody');
    if (!tbody) return;
    const data = filteredData || sampleData.faculty;

    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">👨‍🏫</div><h3>No Faculty Found</h3><p>Try adjusting your search or filter criteria.</p></div></td></tr>`;
      return;
    }

    tbody.innerHTML = data.map(f => `
      <tr>
        <td><span style="font-weight:600;color:var(--primary-600);font-size:0.85rem;">${f.id}</span></td>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="dashboard-avatar" style="width:32px;height:32px;font-size:0.75rem;background:var(--primary-100);color:var(--primary-700);">${f.name.charAt(0)}</div>
            <div>
              <div style="font-weight:500;font-size:0.9rem;">${f.name}</div>
              <div style="font-size:0.75rem;color:var(--secondary-400);">${f.email}</div>
            </div>
          </div>
        </td>
        <td style="font-size:0.85rem;">${f.dept}</td>
        <td style="font-size:0.85rem;">${f.position}</td>
        <td style="font-size:0.85rem;">${f.courses}</td>
        <td><span class="badge ${f.status === 'Active' ? 'badge-success' : 'badge-warning'}">${f.status}</span></td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-secondary" onclick="window.viewFaculty('${f.id}')" title="View">👁️</button>
            <button class="btn btn-sm btn-primary" onclick="window.editFaculty('${f.id}')" title="Edit">✏️</button>
            <button class="btn btn-sm btn-danger" onclick="window.deleteFaculty('${f.id}')" title="Delete">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  window.viewFaculty = function(id) {
    const faculty = sampleData.faculty.find(f => f.id === id);
    if (!faculty) return;
    openModal('Faculty Details - ' + faculty.id, `
      <div class="detail-grid">
        <div class="detail-row">
          <span class="detail-label">Full Name</span>
          <span class="detail-value">${faculty.name}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Email</span>
          <span class="detail-value">${faculty.email}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Phone</span>
          <span class="detail-value">${faculty.phone}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Department</span>
          <span class="detail-value">${faculty.dept}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Position</span>
          <span class="detail-value">${faculty.position}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Qualification</span>
          <span class="detail-value">${faculty.qualification}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Join Date</span>
          <span class="detail-value">${faculty.joinDate}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Courses Assigned</span>
          <span class="detail-value">${faculty.courses}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Status</span>
          <span class="detail-value"><span class="badge ${faculty.status === 'Active' ? 'badge-success' : 'badge-warning'}">${faculty.status}</span></span>
        </div>
      </div>
    `, `<button class="btn btn-secondary" onclick="closeModal()">Close</button>`);
  };

  window.editFaculty = function(id) {
    const faculty = sampleData.faculty.find(f => f.id === id);
    if (!faculty) return;
    openModal('Edit Faculty', `
      <form onsubmit="return false;">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input type="text" class="form-input" value="${faculty.name}">
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" class="form-input" value="${faculty.email}">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Department</label>
            <input type="text" class="form-input" value="${faculty.dept}">
          </div>
          <div class="form-group">
            <label class="form-label">Position</label>
            <select class="form-select">
              <option ${faculty.position === 'Professor' ? 'selected' : ''}>Professor</option>
              <option ${faculty.position === 'Associate Professor' ? 'selected' : ''}>Associate Professor</option>
              <option ${faculty.position === 'Assistant Professor' ? 'selected' : ''}>Assistant Professor</option>
              <option ${faculty.position === 'Lecturer' ? 'selected' : ''}>Lecturer</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select class="form-select">
            <option ${faculty.status === 'Active' ? 'selected' : ''}>Active</option>
            <option ${faculty.status === 'On Leave' ? 'selected' : ''}>On Leave</option>
            <option>Inactive</option>
          </select>
        </div>
      </form>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="showAdminToast('Faculty updated!', 'success'); closeModal();">Save Changes</button>
    `);
  };

  window.addFaculty = function() {
    openModal('Add New Faculty', `
      <form onsubmit="return false;">
        <div class="form-group">
          <label class="form-label">Full Name <span style="color:var(--danger);">*</span></label>
          <input type="text" class="form-input" placeholder="Enter full name">
        </div>
        <div class="form-group">
          <label class="form-label">Email <span style="color:var(--danger);">*</span></label>
          <input type="email" class="form-input" placeholder="email@edumanage.com">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Department</label>
            <select class="form-select">
              <option>Computer Science</option>
              <option>Business Administration</option>
              <option>Electrical Engineering</option>
              <option>Medicine</option>
              <option>Psychology</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Position</label>
            <select class="form-select">
              <option>Professor</option>
              <option>Associate Professor</option>
              <option>Assistant Professor</option>
              <option>Lecturer</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Qualification</label>
          <input type="text" class="form-input" placeholder="e.g. PhD Computer Science">
        </div>
      </form>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="showAdminToast('Faculty added successfully!', 'success'); closeModal();">Add Faculty</button>
    `);
  };

  window.deleteFaculty = function(id) {
    const faculty = sampleData.faculty.find(f => f.id === id);
    if (!faculty) return;
    openModal('Confirm Delete', `
      <div style="text-align:center;padding:10px 0;">
        <div style="font-size:3rem;margin-bottom:16px;">⚠️</div>
        <h3 style="margin-bottom:8px;">Delete Faculty</h3>
        <p style="color:var(--secondary-500);">Remove <strong>${faculty.name}</strong> from faculty?</p>
      </div>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-danger" onclick="showAdminToast('${faculty.name} removed.', 'warning'); closeModal();">Remove</button>
    `, 'modal-sm');
  };

  // ===== Admissions Management =====
  function renderAdmissionsTable(filteredData) {
    const tbody = document.getElementById('admissionsTableBody');
    if (!tbody) return;
    const data = filteredData || sampleData.admissions;

    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">📋</div><h3>No Applications Found</h3><p>Try adjusting your search or filter criteria.</p></div></td></tr>`;
      return;
    }

    tbody.innerHTML = data.map(a => `
      <tr>
        <td><span style="font-weight:600;color:var(--primary-600);font-size:0.85rem;">${a.id}</span></td>
        <td>
          <div style="font-weight:500;font-size:0.9rem;">${a.name}</div>
          <div style="font-size:0.75rem;color:var(--secondary-400);">${a.email}</div>
        </td>
        <td style="font-size:0.85rem;">${a.program}</td>
        <td style="font-size:0.85rem;">${a.appliedDate}</td>
        <td><span class="badge ${a.status === 'Accepted' ? 'badge-success' : a.status === 'Rejected' ? 'badge-danger' : a.status === 'Shortlisted' ? 'badge-info' : a.status === 'Reviewed' ? 'badge-warning' : 'badge-gray'}">${a.status}</span></td>
        <td style="font-size:0.85rem;">${a.phone}</td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-secondary" onclick="window.viewAdmission('${a.id}')" title="View">👁️</button>
            <button class="btn btn-sm btn-primary" onclick="window.editAdmission('${a.id}')" title="Update Status">✏️</button>
            <button class="btn btn-sm btn-danger" onclick="window.deleteAdmission('${a.id}')" title="Delete">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  window.viewAdmission = function(id) {
    const adm = sampleData.admissions.find(a => a.id === id);
    if (!adm) return;
    openModal('Application Details - ' + adm.id, `
      <div class="detail-grid">
        <div class="detail-row">
          <span class="detail-label">Applicant Name</span>
          <span class="detail-value">${adm.name}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Email</span>
          <span class="detail-value">${adm.email}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Phone</span>
          <span class="detail-value">${adm.phone}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Program</span>
          <span class="detail-value">${adm.program}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Applied Date</span>
          <span class="detail-value">${adm.appliedDate}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Status</span>
          <span class="detail-value"><span class="badge ${adm.status === 'Accepted' ? 'badge-success' : adm.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}">${adm.status}</span></span>
        </div>
        <div class="detail-row full-width">
          <span class="detail-label">Qualifications</span>
          <span class="detail-value">${adm.qualifications}</span>
        </div>
        <div class="detail-row full-width">
          <span class="detail-label">Previous School</span>
          <span class="detail-value">${adm.previousSchool}</span>
        </div>
      </div>
    `, `<button class="btn btn-secondary" onclick="closeModal()">Close</button>`);
  };

  window.editAdmission = function(id) {
    const adm = sampleData.admissions.find(a => a.id === id);
    if (!adm) return;
    openModal('Update Application - ' + adm.id, `
      <p style="color:var(--secondary-500);margin-bottom:20px;">Update status for <strong>${adm.name}</strong>'s application to <strong>${adm.program}</strong>.</p>
      <div class="form-group">
        <label class="form-label">Application Status</label>
        <select class="form-select" id="statusSelect">
          <option ${adm.status === 'Pending' ? 'selected' : ''}>Pending</option>
          <option ${adm.status === 'Reviewed' ? 'selected' : ''}>Reviewed</option>
          <option ${adm.status === 'Shortlisted' ? 'selected' : ''}>Shortlisted</option>
          <option ${adm.status === 'Accepted' ? 'selected' : ''}>Accepted</option>
          <option ${adm.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Admin Notes</label>
        <textarea class="form-textarea" rows="3" placeholder="Add notes about this application..."></textarea>
      </div>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="showAdminToast('Application status updated!', 'success'); closeModal();">Update Status</button>
    `);
  };

  window.deleteAdmission = function(id) {
    const adm = sampleData.admissions.find(a => a.id === id);
    if (!adm) return;
    openModal('Confirm Delete', `
      <div style="text-align:center;padding:10px 0;">
        <div style="font-size:3rem;margin-bottom:16px;">⚠️</div>
        <h3 style="margin-bottom:8px;">Delete Application</h3>
        <p style="color:var(--secondary-500);">Remove <strong>${adm.name}</strong>'s application?</p>
      </div>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-danger" onclick="showAdminToast('Application deleted.', 'warning'); closeModal();">Delete</button>
    `, 'modal-sm');
  };

  // ===== Users Management =====
  function renderUsersTable(filteredData) {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    const data = filteredData || sampleData.users;

    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">👤</div><h3>No Users Found</h3><p>Try adjusting your search or filter criteria.</p></div></td></tr>`;
      return;
    }

    tbody.innerHTML = data.map(u => `
      <tr>
        <td><span style="font-weight:600;color:var(--primary-600);font-size:0.85rem;">${u.id}</span></td>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="dashboard-avatar" style="width:32px;height:32px;font-size:0.75rem;background:var(--primary-100);color:var(--primary-700);">${u.name.charAt(0)}</div>
            <div>
              <div style="font-weight:500;font-size:0.9rem;">${u.name}</div>
              <div style="font-size:0.75rem;color:var(--secondary-400);">${u.email}</div>
            </div>
          </div>
        </td>
        <td><span class="badge badge-info">${u.role}</span></td>
        <td><span class="badge ${u.status === 'Active' ? 'badge-success' : 'badge-gray'}">${u.status}</span></td>
        <td style="font-size:0.85rem;">${u.lastLogin}</td>
        <td style="font-size:0.85rem;">${u.joined}</td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-primary" onclick="window.editUser('${u.id}')" title="Edit">✏️</button>
            <button class="btn btn-sm btn-danger" onclick="window.deleteUser('${u.id}')" title="Delete">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  window.editUser = function(id) {
    const user = sampleData.users.find(u => u.id === id);
    if (!user) return;
    openModal('Edit User - ' + user.id, `
      <form onsubmit="return false;">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input type="text" class="form-input" value="${user.name}">
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" class="form-input" value="${user.email}">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Role</label>
            <select class="form-select">
              <option ${user.role === 'Super Admin' ? 'selected' : ''}>Super Admin</option>
              <option ${user.role === 'Administrator' ? 'selected' : ''}>Administrator</option>
              <option ${user.role === 'Registrar' ? 'selected' : ''}>Registrar</option>
              <option ${user.role === 'Editor' ? 'selected' : ''}>Editor</option>
              <option ${user.role === 'Viewer' ? 'selected' : ''}>Viewer</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Status</label>
            <select class="form-select">
              <option ${user.status === 'Active' ? 'selected' : ''}>Active</option>
              <option ${user.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
            </select>
          </div>
        </div>
      </form>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="showAdminToast('User updated!', 'success'); closeModal();">Save Changes</button>
    `);
  };

  window.addUser = function() {
    openModal('Add New User', `
      <form onsubmit="return false;">
        <div class="form-group">
          <label class="form-label">Full Name <span style="color:var(--danger);">*</span></label>
          <input type="text" class="form-input" placeholder="Enter full name">
        </div>
        <div class="form-group">
          <label class="form-label">Email <span style="color:var(--danger);">*</span></label>
          <input type="email" class="form-input" placeholder="email@edumanage.com">
        </div>
        <div class="form-group">
          <label class="form-label">Password <span style="color:var(--danger);">*</span></label>
          <input type="password" class="form-input" placeholder="Enter password">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div class="form-group">
            <label class="form-label">Role</label>
            <select class="form-select">
              <option>Administrator</option>
              <option>Registrar</option>
              <option>Editor</option>
              <option>Viewer</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Status</label>
            <select class="form-select">
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>
      </form>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="showAdminToast('User added successfully!', 'success'); closeModal();">Add User</button>
    `);
  };

  window.deleteUser = function(id) {
    const user = sampleData.users.find(u => u.id === id);
    if (!user) return;
    openModal('Confirm Delete', `
      <div style="text-align:center;padding:10px 0;">
        <div style="font-size:3rem;margin-bottom:16px;">⚠️</div>
        <h3 style="margin-bottom:8px;">Delete User</h3>
        <p style="color:var(--secondary-500);">Remove <strong>${user.name}</strong> from the system?</p>
      </div>
    `, `
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-danger" onclick="showAdminToast('${user.name} deleted.', 'warning'); closeModal();">Delete</button>
    `, 'modal-sm');
  };

  // ===== Search & Filter Functionality =====
  function filterTable(searchInput, tableId, dataArray, fields) {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) return dataArray;
    return dataArray.filter(item => {
      return fields.some(field => {
        const val = item[field];
        return val && val.toString().toLowerCase().includes(query);
      });
    });
  }

  // Search for students
  const studentSearch = document.getElementById('studentSearch');
  if (studentSearch) {
    studentSearch.addEventListener('input', function() {
      const filtered = filterTable(this, 'studentsTableBody', sampleData.students, ['name', 'email', 'id', 'course', 'phone']);
      renderStudentsTable(filtered);
    });
  }

  // Search for courses
  const courseSearch = document.getElementById('courseSearch');
  if (courseSearch) {
    courseSearch.addEventListener('input', function() {
      const filtered = filterTable(this, 'coursesTableBody', sampleData.courses, ['name', 'id', 'dept', 'instructor']);
      renderCoursesTable(filtered);
    });
  }

  // Search for faculty
  const facultySearch = document.getElementById('facultySearch');
  if (facultySearch) {
    facultySearch.addEventListener('input', function() {
      const filtered = filterTable(this, 'facultyTableBody', sampleData.faculty, ['name', 'email', 'dept', 'position']);
      renderFacultyTable(filtered);
    });
  }

  // Search for admissions
  const admissionSearch = document.getElementById('admissionSearch');
  if (admissionSearch) {
    admissionSearch.addEventListener('input', function() {
      const filtered = filterTable(this, 'admissionsTableBody', sampleData.admissions, ['name', 'email', 'id', 'program']);
      renderAdmissionsTable(filtered);
    });
  }

  // Search for users
  const userSearch = document.getElementById('userSearch');
  if (userSearch) {
    userSearch.addEventListener('input', function() {
      const filtered = filterTable(this, 'usersTableBody', sampleData.users, ['name', 'email', 'role', 'id']);
      renderUsersTable(filtered);
    });
  }

  // ===== Notifications =====
  if (notificationBell) {
    notificationBell.addEventListener('click', function() {
      const notifCount = 3;
      openModal('Notifications (' + notifCount + ')', `
        <div class="activity-feed">
          <div class="activity-item">
            <div class="activity-icon blue">📋</div>
            <div class="activity-content">
              <div class="activity-text">New admission application from <strong>Zara Malik</strong></div>
              <div class="activity-time">5 minutes ago</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-icon yellow">💰</div>
            <div class="activity-content">
              <div class="activity-text">Fee payment pending for <strong>15 students</strong></div>
              <div class="activity-time">1 hour ago</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-icon green">✅</div>
            <div class="activity-content">
              <div class="activity-text">System update <strong>v2.4.0</strong> installed successfully</div>
              <div class="activity-time">3 hours ago</div>
            </div>
          </div>
        </div>
      `, `<button class="btn btn-secondary" onclick="closeModal()">Close</button>`);
      // Clear notification dot
      if (notificationDot) notificationDot.style.display = 'none';
    });
  }

  // ===== Logout =====
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      showAdminToast('Logged out successfully!', 'success');
      setTimeout(function() {
        window.location.href = 'login.html';
      }, 1000);
    });
  }

  // ===== Initialize =====
  navigateTo('dashboard');
});
