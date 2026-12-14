document.addEventListener("DOMContentLoaded", function () {
  const user = checkSession();

  if (user) {
    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
      dateElement.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    }
    
    const headerInfo = document.querySelector('.header-info');
    if (headerInfo) {
      headerInfo.innerHTML = `
        <div class="fs-6"><strong>:: ${user.nim} - ${user.name.toUpperCase()}</strong> (FAKULTAS TEKNOLOGI INFORMASI - TEKNIK INFORMATIKA)</div>
        <div class="small opacity-75"><strong>:: SEMESTER 3</strong> TA 2025 - 2026</div>
        <div class="badge bg-warning text-dark mt-1">Beban SKS Maksimal: 24 SKS</div>
      `;
    }

    // 1. Muat data utama komponen Semua Hari
    loadScheduleData();

    // 2. Deteksi tombol pindah tab hari
    const tabButtons = document.querySelectorAll('#scheduleTab button.nav-link');
    
    tabButtons.forEach(button => {
      button.addEventListener('shown.bs.tab', function (e) {
        const targetId = e.target.getAttribute('data-bs-target');
        filterJadwalBerdasarkanTab(targetId);
      });
    });
  }
});

function loadScheduleData() {
  // Mengambil data KRS yang valid disetujui
  const courses = JSON.parse(localStorage.getItem('JADWAL_DISETUJUI')) || [];

  // Urutkan data berdasarkan hari agar Semua Hari berurutan rapi
  const dayOrder = { 'Senin': 1, 'Selasa': 2, 'Rabu': 3, 'Kamis': 4, 'Jumat': 5, 'Sabtu': 6 };
  courses.sort((a, b) => dayOrder[a.day] - dayOrder[b.day]);

  // Update badge ringkasan mata kuliah & total SKS di bagian atas halaman
  const badges = document.querySelectorAll('main .badge.rounded-pill');
  if (badges.length >= 2) {
    const totalSKS = courses.reduce((sum, c) => sum + c.sks, 0);
    badges[0].innerHTML = `<i class="fas fa-book-open me-1 text-primary"></i> ${courses.length} Mata Kuliah`;
    badges[1].innerHTML = `<i class="fas fa-graduation-cap me-1 text-success"></i> ${totalSKS} Total SKS`;
  }

  const desktopTbody = document.querySelector('#all-panels .table tbody');
  const mobileContainer = document.querySelector('#all-panels .d-block.d-md-none');

  if (courses.length === 0) {
    if (desktopTbody) desktopTbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">Belum ada kelas yang disetujui. Silakan ajukan persetujuan KRS terlebih dahulu.</td></tr>';
    if (mobileContainer) mobileContainer.innerHTML = '<div class="alert alert-info text-center">Belum ada kelas yang disetujui. Silakan ajukan persetujuan KRS terlebih dahulu.</div>';
    return;
  }

  if (desktopTbody) desktopTbody.innerHTML = '';
  if (mobileContainer) mobileContainer.innerHTML = '';

  courses.forEach(course => {
    let color = 'bg-primary';
    if (course.day === 'Selasa') color = 'bg-success';
    if (course.day === 'Rabu') color = 'bg-warning text-dark';
    if (course.day === 'Kamis') color = 'bg-info text-dark';
    if (course.day === 'Jumat') color = 'bg-danger';

    // 1. Suntik ke Tabel Desktop
    if (desktopTbody) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="ps-4"><span class="badge ${color} px-3 py-2 fw-bold rounded text-uppercase">${course.day}</span></td>
        <td>
          <div class="d-flex align-items-center gap-2">
            <i class="far fa-clock text-secondary"></i>
            <div>
              <span class="fw-bold d-block text-dark">${course.time}</span>
              <small class="text-muted text-xs">${parseInt(course.time) < 12 ? 'Sesi Pagi' : 'Sesi Siang'}</small>
            </div>
          </div>
        </td>
        <td>
          <span class="fw-bold text-dark d-block">${course.name}</span>
          <small class="text-muted">${course.code} &bull; Kelas A</small>
        </td>
        <td class="text-center">
          <span class="badge bg-light text-dark border px-2.5 py-1.5 font-monospace">${course.sks} SKS</span>
        </td>
        <td>
          <span class="badge ${course.room.toLowerCase().includes('lab') ? 'bg-danger-subtle text-danger' : 'bg-info-subtle text-info'} px-2.5 py-1.5">
            <i class="${course.room.toLowerCase().includes('lab') ? 'fas fa-laptop-code' : 'fas fa-door-open'} me-1"></i> ${course.room}
          </span>
        </td>
        <td class="pe-4 text-secondary fw-medium"><i class="far fa-user-circle me-1"></i> ${course.lecturer}</td>
      `;
      desktopTbody.appendChild(tr);
    }

    // 2. Suntik ke Card Mobile
    if (mobileContainer) {
      let borderClass = 'border-primary';
      if (course.day === 'Selasa') borderClass = 'border-success';
      if (course.day === 'Rabu') borderClass = 'border-warning';
      if (course.day === 'Kamis') borderClass = 'border-info';
      if (course.day === 'Jumat') borderClass = 'border-danger';

      const card = document.createElement('div');
      card.className = `card border-0 shadow-sm rounded-3 mb-3 border-start ${borderClass} border-4`;
      card.innerHTML = `
        <div class="card-body p-3">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <span class="badge ${color} fw-bold">${course.day.toUpperCase()}</span>
            <span class="badge bg-light text-dark border font-monospace">${course.sks} SKS</span>
          </div>
          <h5 class="fw-bold text-dark mb-1 fs-6">${course.name}</h5>
          <p class="text-muted small mb-3"><i class="far fa-user-circle me-1"></i> ${course.lecturer}</p>
          <div class="d-flex justify-content-between align-items-center bg-light p-2 rounded-2 small text-secondary">
            <div><i class="far fa-clock me-1 text-muted"></i> ${course.time}</div>
            <div><i class="fas fa-map-marker-alt me-1 text-muted"></i> ${course.room}</div>
          </div>
        </div>
      `;
      mobileContainer.appendChild(card);
    }
  });
}

function filterJadwalBerdasarkanTab(targetId) {
  if (targetId === '#all-panels') {
    loadScheduleData();
    return;
  }

  const dayMapping = {
    '#senin-panel': 'Senin',
    '#selasa-panel': 'Selasa',
    '#rabu-panel': 'Rabu',
    '#kamis-panel': 'Kamis',
    '#jumat-panel': 'Jumat',
    '#sabtu-panel': 'Sabtu'
  };

  const selectedDay = dayMapping[targetId];
  
  // PERBAIKAN DI SINI: Samakan pembacaan key dengan data JADWAL_DISETUJUI
  const allCourses = JSON.parse(localStorage.getItem('JADWAL_DISETUJUI')) || [];

  const filtered = allCourses.filter(c => c.day.toLowerCase() === selectedDay.toLowerCase());
  const panelContainer = document.querySelector(targetId);

  if (!panelContainer) return;

  if (filtered.length === 0) {
    panelContainer.innerHTML = `
      <div class="alert alert-light text-center py-4 border rounded shadow-sm text-muted m-2">
        <i class="fas fa-calendar-minus d-block mb-2 fs-3 text-secondary"></i>
        Tidak ada jadwal kuliah di hari ${selectedDay}.
      </div>`;
    return;
  }

  let htmlResult = `
    <div class="card shadow-sm border-0 rounded-3 overflow-hidden m-2">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark">
            <tr>
              <th class="ps-4 py-3 text-uppercase fs-7 tracking-wider" style="width: 20%;">Waktu</th>
              <th class="py-3 text-uppercase fs-7 tracking-wider" style="width: 40%;">Mata Kuliah</th>
              <th class="py-3 text-center text-uppercase fs-7 tracking-wider" style="width: 10%;">SKS</th>
              <th class="py-3 text-uppercase fs-7 tracking-wider" style="width: 15%;">Ruangan</th>
              <th class="py-3 pe-4 text-uppercase fs-7 tracking-wider" style="width: 15%;">Dosen Pengampu</th>
            </tr>
          </thead>
          <tbody>`;

  filtered.forEach(c => {
    const isLab = c.room.toLowerCase().includes('lab') || c.room.toLowerCase().includes('r.');
    const roomBadgeColor = isLab ? 'bg-danger-subtle text-danger' : 'bg-info-subtle text-info';
    const roomIcon = isLab ? 'fas fa-laptop-code' : 'fas fa-door-open';
    const clockColor = parseInt(c.time) < 12 ? 'text-warning' : 'text-info';

    htmlResult += `
      <tr>
        <td class="ps-4">
          <div class="d-flex align-items-center gap-2">
            <i class="far fa-clock ${clockColor}"></i>
            <div>
              <span class="fw-bold d-block text-dark">${c.time}</span>
              <small class="text-muted text-xs">${parseInt(c.time) < 12 ? 'Sesi Pagi' : 'Sesi Siang'}</small>
            </div>
          </div>
        </td>
        <td>
          <span class="fw-bold text-dark d-block">${c.name}</span>
          <small class="text-muted">${c.code} &bull; Kelas A</small>
        </td>
        <td class="text-center">
          <span class="badge bg-light text-dark border px-2.5 py-1.5 font-monospace">${c.sks} SKS</span>
        </td>
        <td>
          <span class="badge ${roomBadgeColor} px-2.5 py-1.5">
            <i class="${roomIcon} me-1"></i> ${c.room}
          </span>
        </td>
        <td class="pe-4 text-secondary fw-medium">
          <i class="far fa-user-circle me-1"></i> ${c.lecturer}
        </td>
      </tr>`;
  });

  htmlResult += `</tbody></table></div></div>`;
  panelContainer.innerHTML = htmlResult;
}