const PALETTE = {
  primary: '#3B82F6',  // Blue
  secondary: '#10B981',  // Green
  accent: '#EAB308',  // Yellow
  danger: '#EF4444',  // Red
  neutral: '#6B7280'   // Gray
};

// Endangered Languages Chart (Doughnut example)
new Chart(document.getElementById('endangeredChart'), {
  type: 'doughnut',
  data: {
    labels: ['Safe', 'Vulnerable', 'Definitely Endangered', 'Severely Endangered', 'Critically Endangered', 'Extinct'],
    datasets: [{
      data: [2500, 1500, 1000, 800, 600, 764],  // Sample 2025 data; update as needed
      backgroundColor: [PALETTE.secondary, PALETTE.accent, PALETTE.primary, PALETTE.neutral, PALETTE.danger, '#1F2937']
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'right' },
      title: { display: true, text: 'Language Endangerment Levels (2025)' }
    }
  }
});

// Global Speakers Chart (Bar example)
new Chart(document.getElementById('speakersChart'), {
  type: 'bar',
  data: {
    labels: ['Mandarin', 'Spanish', 'English', 'Hindi', 'Arabic', 'Others'],
    datasets: [{
      label: 'Native Speakers (Millions)',
      data: [920, 480, 380, 340, 270, 3774],  // Sample data
      backgroundColor: PALETTE.primary
    }, {
      label: 'Second Language Speakers (Millions)',
      data: [200, 80, 1200, 260, 150, 1000],  // Sample data
      backgroundColor: PALETTE.secondary
    }]
  },
  options: {
    responsive: true,
    scales: { y: { beginAtZero: true } },
    plugins: { title: { display: true, text: 'Top Languages by Speakers (2025)' } }
  }
});

// Market Growth Chart (Line example)
new Chart(document.getElementById('marketGrowthChart'), {
  type: 'line',
  data: {
    labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
    datasets: [{
      label: 'Online Language Learning Market ($B)',
      data: [12, 14, 18, 22, 28, 35],  // Projected growth
      borderColor: PALETTE.accent,
      tension: 0.1
    }]
  },
  options: {
    responsive: true,
    plugins: { title: { display: true, text: 'Growth of Online Language Learning (2020-2025)' } }
  }
});

// Popular Languages Chart (Polar Area example)
new Chart(document.getElementById('popularLanguagesChart'), {
  type: 'polarArea',
  data: {
    labels: ['English', 'Spanish', 'French', 'Mandarin', 'German', 'Japanese'],
    datasets: [{
      data: [60, 15, 10, 8, 4, 3],  // Popularity percentages
      backgroundColor: [PALETTE.primary, PALETTE.secondary, PALETTE.accent, PALETTE.danger, PALETTE.neutral, '#8B5CF6']
    }]
  },
  options: {
    responsive: true,
    plugins: { title: { display: true, text: 'Most Popular Languages to Learn (2025)' } }
  }
});