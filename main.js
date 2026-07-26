document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader Hide
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => { preloader.style.display = 'none'; }, 600);
  }

  // 2. Dark Mode Toggle
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      themeToggleBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
  }

  // 3. Back To Top Button
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      backToTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
    });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Result Calculator Trigger
  const calcBtn = document.getElementById('calculateResultBtn');
  if (calcBtn) {
    calcBtn.addEventListener('click', calculateMarks);
    calculateMarks(); // Runs automatically on load
  }

  // 5. Setup Search and Filter
  setupTableSearch();

  // 6. Initialize Chart.js Bar Chart
  const ctx = document.getElementById('strengthChart');
  if (ctx) {
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Playgroup', 'Nursery', 'Prep', 'Class 1-5', 'Class 6-8', 'Class 9-10', 'O Levels'],
        datasets: [{
          label: 'Enrolled Students',
          data: [25, 30, 35, 150, 120, 110, 80],
          backgroundColor: '#328cc1'
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true }
        }
      }
    });
  }
});

// Marks and Grade Calculator Function
function calculateMarks() {
  const rows = document.querySelectorAll('#resultsTable tbody tr');
  rows.forEach(row => {
    const inputs = row.querySelectorAll('.subject-mark');
    let totalObtained = 0;
    const maxMarks = inputs.length * 100;

    inputs.forEach(input => {
      const val = parseFloat(input.value) || 0;
      totalObtained += val;
    });

    const percentage = maxMarks > 0 ? ((totalObtained / maxMarks) * 100).toFixed(1) : 0;
    
    let grade = 'Fail';
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 80) grade = 'A';
    else if (percentage >= 70) grade = 'B';
    else if (percentage >= 60) grade = 'C';
    else if (percentage >= 50) grade = 'D';

    const totalTd = row.querySelector('.total-marks');
    const pctTd = row.querySelector('.percentage');
    const gradeTd = row.querySelector('.grade');

    if (totalTd) totalTd.textContent = totalObtained + ' / ' + maxMarks;
    if (pctTd) pctTd.textContent = percentage + '%';
    if (gradeTd) {
      gradeTd.textContent = grade;
      gradeTd.className = 'grade fw-bold ' + (grade === 'Fail' ? 'text-danger' : 'text-success');
    }
  });
}

// Search and Filter Functionality for Enrollment Table
function setupTableSearch() {
  const searchInput = document.getElementById('searchInput');
  const classFilter = document.getElementById('classFilter');
  const sectionFilter = document.getElementById('sectionFilter');

  function filterData() {
    const query = searchInput ? searchInput.value.toLowerCase() : '';
    const selectedClass = classFilter ? classFilter.value : 'all';
    const selectedSection = sectionFilter ? sectionFilter.value : 'all';

    const rows = document.querySelectorAll('.filterable-table tbody tr');
    let visibleCount = 0;

    rows.forEach(row => {
      const text = row.innerText.toLowerCase();
      const rowClass = row.getAttribute('data-class') || '';
      const rowSection = row.getAttribute('data-section') || '';

      const matchesSearch = text.includes(query);
      const matchesClass = selectedClass === 'all' || rowClass === selectedClass;
      const matchesSection = selectedSection === 'all' || rowSection === selectedSection;

      if (matchesSearch && matchesClass && matchesSection) {
        row.style.display = '';
        visibleCount++;
      } else {
        row.style.display = 'none';
      }
    });

    const countDisplay = document.getElementById('totalStudentCounter');
    if (countDisplay) {
      countDisplay.textContent = visibleCount;
    }
  }

  if (searchInput) searchInput.addEventListener('keyup', filterData);
  if (classFilter) classFilter.addEventListener('change', filterData);
  if (sectionFilter) sectionFilter.addEventListener('change', filterData);
}