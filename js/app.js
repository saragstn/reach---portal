/**
 * Student Administrative Portal - Main Logic
 * All data stored in localStorage
 * Combined & Unified Production Version
 */

// ============================================
// MASTER MOCK DATA CONFIGURATION
// ============================================

const DEFAULT_USERS = [
  {
    nim: "11223344",
    password: "rahasia123",
    name: "Budi Santoso"
  },
  {
    nim: "11223345",
    password: "password456",
    name: "Ani Wijaya"
  },
  {
    nim: "562024006",
    password: "hanum3421",
    name: "Hanum Iman Azzahra"
  }
];

const DEFAULT_COURSES = [
  { code: "MK001", name: "Algoritma & Pemrograman", sks: 3, day: "Senin", time: "08:00 - 10:00", room: "R.201", lecturer: "Dr. Andi" },
  { code: "MK002", name: "Basis Data", sks: 3, day: "Selasa", time: "10:00 - 12:00", room: "R.302", lecturer: "Dr. Sari" },
  { code: "MK003", name: "Kalkulus", sks: 2, day: "Rabu", time: "08:00 - 10:00", room: "R.101", lecturer: "Prof. Budi" },
  { code: "MK004", name: "Sistem Operasi", sks: 3, day: "Kamis", time: "13:00 - 15:00", room: "R.205", lecturer: "Dr. Rina" },
  { code: "MK005", name: "Jaringan Komputer", sks: 3, day: "Jumat", time: "10:00 - 12:00", room: "Lab.1", lecturer: "Dr. Ahmad" },
  { code: "MK006", name: "Pemrograman Web", sks: 3, day: "Senin", time: "13:00 - 15:00", room: "Lab.2", lecturer: "Dr. Maya" },
  { code: "MK007", name: "Kecerdasan Buatan", sks: 3, day: "Selasa", time: "08:00 - 10:00", room: "R.303", lecturer: "Prof. Dedi" },
  { code: "MK008", name: "Statistika", sks: 2, day: "Rabu", time: "10:00 - 12:00", room: "R.102", lecturer: "Dr. Lisa" }
];

const DEFAULT_PROFILE = [
  {
    nim: "11223344",
    name: "Budi Santoso",
    address: "Jl. Diponegoro No. 12, Salatiga",
    phone: "081234567890",
    email: "11223344@student.edu",
    bank: "BCA",
    accountNumber: "1234567890",
    accountName: "Budi Santoso"
  },
  {
    nim: "11223345",
    name: "Ani Wijaya",
    address: "Jl. Kemiri No. 12, Salatiga",
    phone: "0812348767890",
    email: "11223345@student.edu",
    bank: "BRI",
    accountNumber: "1234657890",
    accountName: "Ani Wijaya"
  },
  {
    nim: "562024006",
    name: "Hanum Iman Azzahra",
    address: "Jl. Nogosari kel.Bugel, Salatiga",
    phone: "083825207184",
    email: "562024006@student.edu",
    bank: "BRI",
    accountNumber: "35461564863",
    accountName: "Hanum Iman Azzahra"
  }
];

// Data transkrip nilai masa lalu (Semester 1 & Semester 2) untuk kalkulasi KHS & IPK
const MASTER_TRANSKRIP_DATA = [
  { code: 'MK101', name: 'Pengantar Teknologi Informasi', sks: 3, semester: 1 },
  { code: 'MK102', name: 'Dasar Pemrograman', sks: 3, semester: 1 },
  { code: 'MK103', name: 'Matematika Diskrit', sks: 4, semester: 1 },
  { code: 'MK104', name: 'Pancasila & Kewarganegaraan', sks: 3, semester: 1 },
  { code: 'MK201', name: 'Arsitektur Komputer', sks: 4, semester: 2 },
  { code: 'MK202', name: 'Struktur Data', sks: 3, semester: 2 },
  { code: 'MK203', name: 'Sistem Berkas', sks: 3, semester: 2 },
  { code: 'MK204', name: 'Statistika dan Probabilitas', sks: 2, semester: 2 }
];

// ============================================
// INITIALIZATION KERNEL
// ============================================

function initMockData() {
  // Bersihkan data lama jika format tidak sesuai/terbawa versi lama
  if (localStorage.getItem('TRANSKRIP_DEMO')) {
    localStorage.removeItem('TRANSKRIP_DEMO');
  }
  
  // 1. Simpan Master Data Transkrip Demo (Masa Lalu Sem 1 & 2)
  localStorage.setItem('TRANSKRIP_DEMO', JSON.stringify(MASTER_TRANSKRIP_DATA));

  // 2. Set Data Utama ke LocalStorage
  localStorage.setItem('mock_users', JSON.stringify(DEFAULT_USERS));
  localStorage.setItem('available_courses', JSON.stringify(DEFAULT_COURSES));
  localStorage.setItem('student_profile', JSON.stringify(DEFAULT_PROFILE));
  
  // Set default isi KRS awal otomatis terisi 3 matkul (9 SKS) agar dashboard tersinkronisasi
  if (!localStorage.getItem('my_krs')) {
    localStorage.setItem('my_krs', JSON.stringify(["MK001", "MK002", "MK003"]));
  }
  if (!localStorage.getItem('attendance_log')) {
    localStorage.setItem('attendance_log', JSON.stringify([]));
  }
  if (!localStorage.getItem('krs_status')) {
    localStorage.setItem('krs_status', JSON.stringify('Disetujui'));
  }
  
  // Sinkronisasi mutlak JADWAL_DISETUJUI demi ketepatan data halaman Jadwal Kuliah Anda
  if (!localStorage.getItem('JADWAL_DISETUJUI')) {
    const allCourses = DEFAULT_COURSES;
    const defaultKrs = ["MK001", "MK002", "MK003"];
    const approved = allCourses.filter(c => defaultKrs.includes(c.code));
    localStorage.setItem('JADWAL_DISETUJUI', JSON.stringify(approved));
  }
}

// ============================================
// AUTHENTICATION ENGINE
// ============================================

function login(nim, password) {
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
  const user = users.find(u => u.nim === nim && u.password === password);
  
  if (user) {
    const session = {
      nim: user.nim,
      name: user.name,
      loginAt: new Date().toISOString()
    };
    localStorage.setItem('active_session', JSON.stringify(session));
    return true;
  }
  return false;
}

function logout() {
  localStorage.removeItem('active_session');
  window.location.href = 'login.html';
}

function checkSession() {
  const session = localStorage.getItem('active_session');
  if (session) {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'login.html' || currentPage === '') {
      window.location.href = 'index.html';
    }
    return JSON.parse(session);
  } else {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage !== 'login.html') {
      window.location.href = 'login.html';
    }
    return null;
  }
}

function getCurrentUser() {
  const session = localStorage.getItem('active_session');
  return session ? JSON.parse(session) : null;
}

// ============================================
// LOGIKA AKADEMIK KRS REGISTER
// ============================================

function getKRS() {
  const krsCodes = JSON.parse(localStorage.getItem('my_krs') || '[]');
  const allCourses = JSON.parse(localStorage.getItem('available_courses') || '[]');
  return allCourses.filter(course => krsCodes.includes(course.code));
}

function getAvailableCourses() {
  return JSON.parse(localStorage.getItem('available_courses') || '[]');
}

function addCourse(courseCode) {
  const krs = JSON.parse(localStorage.getItem('my_krs') || '[]');
  const allCourses = JSON.parse(localStorage.getItem('available_courses') || '[]');
  const course = allCourses.find(c => c.code === courseCode);
  
  if (!course) return { success: false, message: 'Mata kuliah tidak ditemukan' };
  if (krs.includes(courseCode)) return { success: false, message: 'Mata kuliah sudah diambil' };
  
  const currentSKS = getTotalSKS();
  if (currentSKS + course.sks > 24) {
    return { success: false, message: 'Melebihi batas maksimal 24 SKS' };
  }
  
  const conflict = checkScheduleConflict(course);
  if (conflict.hasConflict) {
    return { success: false, message: `Jadwal bentrok dengan ${conflict.course}` };
  }
  
  krs.push(courseCode);
  localStorage.setItem('my_krs', JSON.stringify(krs));
  localStorage.setItem('krs_status', JSON.stringify('Draft'));
  return { success: true, message: 'Mata kuliah berhasil ditambahkan' };
}

function dropCourse(courseCode) {
  let krs = JSON.parse(localStorage.getItem('my_krs') || '[]');
  if (!krs.includes(courseCode)) {
    return { success: false, message: 'Mata kuliah tidak ditemukan di KRS' };
  }
  
  krs = krs.filter(code => code !== courseCode);
  localStorage.setItem('my_krs', JSON.stringify(krs));
  localStorage.setItem('krs_status', JSON.stringify('Draft'));
  return { success: true, message: 'Mata kuliah berhasil dibatalkan' };
}

function getTotalSKS() {
  const krs = getKRS();
  return krs.reduce((total, course) => total + course.sks, 0);
}

function checkScheduleConflict(newCourse) {
  const krs = getKRS();
  for (const course of krs) {
    if (course.day === newCourse.day && course.time === newCourse.time) {
      return { hasConflict: true, course: course.name };
    }
  }
  return { hasConflict: false };
}

function getKRSStatus() {
  return JSON.parse(localStorage.getItem('krs_status') || '"Draft"');
}

function approveKRS() {
  localStorage.setItem('krs_status', JSON.stringify('Disetujui'));
}

// ============================================
// SYSTEM ABSENSI & LOG PERKULIAHAN
// ============================================

function doAbsen(courseCode) {
  const attendanceLog = JSON.parse(localStorage.getItem('attendance_log') || '[]');
  const today = new Date().toISOString().split('T')[0];
  
  const alreadyAttended = attendanceLog.some(
    log => log.courseCode === courseCode && log.date === today
  );
  
  if (alreadyAttended) {
    return { success: false, message: 'Anda sudah absen untuk mata kuliah ini hari ini' };
  }
  
  const newLog = {
    courseCode: courseCode,
    date: today,
    status: "Hadir"
  };
  
  attendanceLog.push(newLog);
  localStorage.setItem('attendance_log', JSON.stringify(attendanceLog));
  return { success: true, message: 'Absensi berhasil dicatat' };
}

function getAttendanceLog() {
  return JSON.parse(localStorage.getItem('attendance_log') || '[]');
}

function getAttendanceForCourse(courseCode) {
  const logs = getAttendanceLog();
  return logs.filter(log => log.courseCode === courseCode);
}

// ============================================
// PROFILE SERVICES (NIM MATCHING DRIVEN)
// ============================================

function getProfile() {
  const profiles = JSON.parse(localStorage.getItem('student_profile') || '[]');
  return profiles.find(p => p.nim === getCurrentUser()?.nim) || {};
}

function updateProfile(profileData) {
  const profiles = JSON.parse(localStorage.getItem('student_profile') || '[]');
  const updatedProfiles = profiles.map(p => p.nim === profileData.nim ? profileData : p);
  
  localStorage.setItem('student_profile', JSON.stringify(updatedProfiles));
  return { success: true, message: 'Profil berhasil diperbarui' };
}

// ============================================================================
// CORE ACADEMIC ENGINE GABUNGAN (TRANSKRIP & KHS DINAMIS)
// ============================================================================

/**
 * Menghitung total SKS kumulatif yang telah ditempuh dari TRANSKRIP_DEMO (Sem 1 & 2)
 */
function getTotalPassedCredits() {
  const transkrip = JSON.parse(localStorage.getItem('TRANSKRIP_DEMO')) || [];
  return transkrip.reduce((total, course) => total + (parseInt(course.sks) || 0), 0);
}

/**
 * Menghitung IPK Kumulatif Gabungan secara otomatis dari database TRANSKRIP_DEMO
 */
function calculateGPA() {
  const transkrip = JSON.parse(localStorage.getItem('TRANSKRIP_DEMO')) || [];
  
  if (transkrip.length === 0) return "0.00";
  
  let totalSks = 0;
  let totalWeightedScore = 0;
  
  transkrip.forEach(course => {
    let weight = 4.0; // Default Nilai A memiliki bobot 4.0
    
    // Konfigurasi presisi kode MK yang bernilai B (Bobot 3.0) sesuai sebaran transkrip Anda
    if (course.code === 'MK102' || course.code === 'MK104' || course.code === 'MK202' || course.code === 'MK204') {
      weight = 3.0; 
    }
    
    const sksVal = parseInt(course.sks) || 0;
    totalSks += sksVal;
    totalWeightedScore += (sksVal * weight);
  });
  
  return totalSks > 0 ? (totalWeightedScore / totalSks).toFixed(2) : "0.00";
}

/**
 * Helper mapping penilai otomatis huruf & bobot angka indeks prestasi
 */
function getGradeAndWeightByCode(courseCode) {
  const bGrades = ['MK102', 'MK104', 'MK202', 'MK204'];
  
  if (bGrades.includes(courseCode)) {
    return { grade: 'B', weight: 3.0 };
  }
  return { grade: 'A', weight: 4.0 };
}

// ============================================
// GLOBAL UTILITIES
// ============================================

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
}

function getCourseByCode(code) {
  const courses = getAvailableCourses();
  return courses.find(c => c.code === code);
}

// Eksekusi Bootstrapping Inisialisasi Data Master saat Script Dimuat oleh Browser
initMockData();