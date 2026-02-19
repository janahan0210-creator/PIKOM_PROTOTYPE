// Smart Membership Lifecycle Automation System – Prototype JavaScript

// ===== SAMPLE DATA =====
const applications = [
  { id: 'APP-2026-001', company: 'TechVenture Sdn Bhd', contact: 'Ahmad Razak', type: 'Ordinary', submitted: '2026-02-15', source: 'Web Form', status: 'Pending' },
  { id: 'APP-2026-002', company: 'CloudSync Solutions', contact: 'Sarah Lim', type: 'Corporate', submitted: '2026-02-14', source: 'PDF Upload', status: 'Under Review' },
];

const members = [
  { id: 'M-1001', company: 'TechCorp Malaysia', category: 'Corporate', contact: 'John Lim', email: 'john@techcorp.my', joined: '2023-03-15', renewal: '2026-03-15', status: 'Active' },
  { id: 'M-1002', company: 'Digital Dynamics', category: 'Ordinary', contact: 'Siti Aminah', email: 'siti@digital.my', joined: '2024-06-20', renewal: '2026-06-20', status: 'Active' },
];

const invoices = [
  { invoiceNo: 'INV-2026-0101', member: 'TechCorp Malaysia', amount: 2500, dueDate: '2026-03-15', sentVia: 'Email + WhatsApp', status: 'Pending' },
  { invoiceNo: 'INV-2026-0102', member: 'Digital Dynamics', amount: 1000, dueDate: '2026-06-20', sentVia: 'Email', status: 'Sent' },
];

const payments = [
  { ref: 'FPX-8827361', member: 'TechCorp Malaysia', amount: 2500, date: '2026-02-18', method: 'FPX', invoice: 'INV-2026-0101', status: 'Matched' },
  { ref: 'TFR-9918273', member: 'Unknown', amount: 600, date: '2026-02-17', method: 'Bank Transfer', invoice: '-', status: 'Unmatched' },
];

const notifications = {
  sent: [
    { member: 'TechCorp Malaysia', type: 'Invoice', channel: 'Email', sentAt: '2026-02-18 10:30', subject: 'Invoice INV-2026-0101', status: 'Delivered' },
    { member: 'Digital Dynamics', type: 'Reminder', channel: 'WhatsApp', sentAt: '2026-02-17 14:00', subject: 'Payment Due Reminder', status: 'Delivered' },
  ],
  scheduled: [
    { member: 'CloudSync Solutions', type: 'Reminder', channel: 'Email', scheduledFor: '2026-02-20 09:00', subject: '7-Day Payment Reminder' },
  ],
  failed: [
    { member: 'Old Member Co', channel: 'WhatsApp', attemptedAt: '2026-02-16 16:45', reason: 'Invalid phone number' },
  ]
};

// ===== NAVIGATION =====
document.addEventListener('DOMContentLoaded', function() {
  initNav();
  initCharts();
  renderTables();
});

function initNav() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const page = this.dataset.page;
      openPage(page);
    });
  });
  
  document.getElementById('menuBtn').addEventListener('click', function() {
    document.getElementById('sidebar').classList.toggle('open');
  });
}

function openPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  
  document.getElementById('page-' + pageId).classList.add('active');
  document.querySelector('[data-page="' + pageId + '"]').classList.add('active');
  
  const titles = {
    dashboard: 'Dashboard', applications: 'Applications', members: 'Members',
    invoices: 'Invoices', payments: 'Payments', notifications: 'Notifications', apply: 'New Application'
  };
  document.getElementById('topbarTitle').textContent = titles[pageId] || 'Dashboard';
}

// ===== CHARTS =====
function initCharts() {
  // Membership Growth Chart
  new Chart(document.getElementById('growthChart'), {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [{
        label: 'Members 2025', data: [950, 980, 1010, 1040, 1080, 1120, 1150, 1180, 1200, 1220, 1240, 1248],
        borderColor: '#1a73e8', backgroundColor: 'rgba(26,115,232,0.1)', fill: true, tension: 0.3
      }]
    },
    options: { responsive: true, plugins: { legend: { display: false } } }
  });

  // Category Chart
  new Chart(document.getElementById('categoryChart'), {
    type: 'doughnut',
    data: {
      labels: ['Ordinary', 'Corporate', 'Associate', 'SME'],
      datasets: [{
        data: [520, 180, 320, 228],
        backgroundColor: ['#1a73e8', '#7c3aed', '#f59e0b', '#1e9e6b']
      }]
    },
    options: { responsive: true }
  });

  // Collection Rate Chart
  new Chart(document.getElementById('collectionChart'), {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Collection Rate %', data: [92, 88, 95, 91, 87, 94],
        backgroundColor: '#1e9e6b'
      }]
    },
    options: { responsive: true, scales: { y: { beginAtZero: true, max: 100 } } }
  });

  // Funnel Chart
  new Chart(document.getElementById('funnelChart'), {
    type: 'bar',
    data: {
      labels: ['Submitted', 'Under Review', 'Approved', 'Rejected'],
      datasets: [{
        label: 'Applications', data: [37, 12, 18, 7],
        backgroundColor: ['#1a73e8', '#f59e0b', '#1e9e6b', '#e53935']
      }]
    },
    options: { responsive: true, indexAxis: 'y' }
  });
}

// ===== RENDER TABLES =====
function renderTables() {
  // Applications Table
  const appBody = document.getElementById('appTableBody');
  appBody.innerHTML = applications.map(a => `
    <tr>
      <td>${a.id}</td><td>${a.company}</td><td>${a.contact}</td><td>${a.type}</td>
      <td>${a.submitted}</td><td>${a.source}</td>
      <td><span class="badge badge-${a.status.toLowerCase().replace(' ', '-')}">${a.status}</span></td>
      <td><button class="btn btn-sm btn-outline" onclick="viewApp('${a.id}')">View</button></td>
    </tr>
  `).join('');

  // Members Table
  const memBody = document.getElementById('memberTableBody');
  memBody.innerHTML = members.map(m => `
    <tr>
      <td>${m.id}</td><td>${m.company}</td><td>${m.category}</td><td>${m.contact}</td>
      <td>${m.joined}</td><td>${m.renewal}</td>
      <td><span class="badge badge-${m.status.toLowerCase()}">${m.status}</span></td>
      <td><button class="btn btn-sm btn-outline" onclick="viewMember('${m.id}')">View</button></td>
    </tr>
  `).join('');

  // Invoices Table
  const invBody = document.getElementById('invoiceTableBody');
  invBody.innerHTML = invoices.map(inv => `
    <tr>
      <td>${inv.invoiceNo}</td><td>${inv.member}</td><td>${inv.amount.toLocaleString()}</td>
      <td>${inv.dueDate}</td><td>${inv.sentVia}</td>
      <td><span class="badge badge-${inv.status.toLowerCase()}">${inv.status}</span></td>
      <td><button class="btn btn-sm btn-primary" onclick="previewInvoice('${inv.invoiceNo}')">Preview</button></td>
    </tr>
  `).join('');

  // Payments Table
  const payBody = document.getElementById('payTableBody');
  payBody.innerHTML = payments.map(p => `
    <tr>
      <td>${p.ref}</td><td>${p.member}</td><td>${p.amount.toLocaleString()}</td>
      <td>${p.date}</td><td>${p.method}</td><td>${p.invoice}</td>
      <td><span class="badge badge-${p.status.toLowerCase()}">${p.status}</span></td>
      <td>${p.status === 'Unmatched' ? '<button class="btn btn-sm btn-danger" onclick="matchPayment(\'' + p.ref + '\')">Match</button>' : '-'}</td>
    </tr>
  `).join('');

  // Notifications Tables
  document.getElementById('notifSentBody').innerHTML = notifications.sent.map(n => `
    <tr><td>${n.member}</td><td>${n.type}</td><td>${n.channel}</td><td>${n.sentAt}</td><td>${n.subject}</td><td><span class="badge badge-active">${n.status}</span></td></tr>
  `).join('');
  
  document.getElementById('notifScheduledBody').innerHTML = notifications.scheduled.map(n => `
    <tr><td>${n.member}</td><td>${n.type}</td><td>${n.channel}</td><td>${n.scheduledFor}</td><td>${n.subject}</td></tr>
  `).join('');
  
  document.getElementById('notifFailedBody').innerHTML = notifications.failed.map(n => `
    <tr><td>${n.member}</td><td>${n.channel}</td><td>${n.attemptedAt}</td><td>${n.reason}</td><td><button class="btn btn-sm btn-outline">Retry</button></td></tr>
  `).join('');
}

// ===== HELPER FUNCTIONS =====
function filterTable(tableId, inputId) {
  const filter = document.getElementById(inputId).value.toLowerCase();
  const rows = document.querySelectorAll('#' + tableId + ' tbody tr');
  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(filter) ? '' : 'none';
  });
}

function viewApp(id) {
  const app = applications.find(a => a.id === id);
  alert('Application Details:\n\nID: ' + app.id + '\nCompany: ' + app.company + '\nContact: ' + app.contact + '\nType: ' + app.type + '\nStatus: ' + app.status);
}

function viewMember(id) {
  const m = members.find(x => x.id === id);
  document.getElementById('memberModalContent').innerHTML = `
    <div class="mem-detail">
      <div class="mem-detail-row">
        <div class="mem-detail-col"><label>Member ID</label><span>${m.id}</span></div>
        <div class="mem-detail-col"><label>Company</label><span>${m.company}</span></div>
      </div>
      <div class="mem-detail-row">
        <div class="mem-detail-col"><label>Category</label><span>${m.category}</span></div>
        <div class="mem-detail-col"><label>Status</label><span class="badge badge-${m.status.toLowerCase()}">${m.status}</span></div>
      </div>
      <div class="mem-detail-row">
        <div class="mem-detail-col"><label>Contact</label><span>${m.contact}</span></div>
        <div class="mem-detail-col"><label>Email</label><span>${m.email}</span></div>
      </div>
      <div class="mem-detail-row">
        <div class="mem-detail-col"><label>Joined</label><span>${m.joined}</span></div>
        <div class="mem-detail-col"><label>Renewal</label><span>${m.renewal}</span></div>
      </div>
    </div>
  `;
  openModal('memberModal');
}

function previewInvoice(invNo) {
  const inv = invoices.find(i => i.invoiceNo === invNo);
  document.getElementById('invoicePreviewContent').innerHTML = `
    <div class="inv-header">
      <div class="inv-logo">Smart MLAS</div>
      <div class="inv-tag">INVOICE</div>
    </div>
    <div class="inv-meta">
      <table>
        <tr><td>Invoice No.</td><td>${inv.invoiceNo}</td></tr>
        <tr><td>Member</td><td>${inv.member}</td></tr>
        <tr><td>Due Date</td><td>${inv.dueDate}</td></tr>
      </table>
    </div>
    <table class="inv-items-table">
      <thead><tr><th>Description</th><th>Amount (RM)</th></tr></thead>
      <tbody><tr><td>Annual Membership Fee - ${inv.member}</td><td>${inv.amount.toLocaleString()}</td></tr></tbody>
    </table>
    <div class="inv-total">Total: RM ${inv.amount.toLocaleString()}</div>
    <div class="inv-footer">Payment can be made via FPX, bank transfer, or cheque. Thank you for your membership.</div>
  `;
  openModal('invoiceModal');
}

function generateInvoice() {
  showToast('Invoice generator opened', 'info');
}

function sendInvoice() {
  closeModal('invoiceModal');
  showToast('Invoice sent via Email & WhatsApp!', 'success');
}

function showUploadModal() {
  openModal('uploadModal');
}

function processBankUpload(input) {
  if (input.files.length > 0) {
    document.getElementById('bankUploadResult').innerHTML = '<div style="color:#1e9e6b;font-weight:600;">✅ File uploaded! Processing...<br>Found 2 matched, 1 unmatched transactions.</div>';
    setTimeout(() => { closeModal('uploadModal'); showToast('Bank statement processed successfully!', 'success'); }, 1500);
  }
}

function matchPayment(ref) {
  showToast('Opening manual match for ' + ref, 'info');
}

function showNotifTab(tab, btn) {
  document.querySelectorAll('.notif-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.notif-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('notif-' + tab).classList.add('active');
  btn.classList.add('active');
}

function showFormTab(idx, btn) {
  document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.form-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('fp' + idx).classList.add('active');
  btn.classList.add('active');
}

function nextTab(current) { showFormTab(current + 1, document.querySelectorAll('.form-tab')[current + 1]); }
function prevTab(current) { showFormTab(current - 1, document.querySelectorAll('.form-tab')[current - 1]); }

function selectMemType(el, type) {
  document.querySelectorAll('.mem-type-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('selectedMemType').value = type;
}

function handleUpload(input) {
  const filesDiv = document.getElementById('uploadedFiles');
  Array.from(input.files).forEach(file => {
    filesDiv.innerHTML += `<div class="file-item"><span class="file-item-icon">📄</span>${file.name}<button class="file-item-remove" onclick="this.parentElement.remove()">✕</button></div>`;
  });
  showToast('File(s) uploaded for processing', 'success');
}

function submitApplication(e) {
  e.preventDefault();
  showToast('Application submitted successfully!', 'success');
  setTimeout(() => openPage('applications'), 1500);
}

function exportTable(tableId) {
  showToast('Exporting data to Excel...', 'info');
}

// ===== MODAL & TOAST =====
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', function(e) { if (e.target === this) closeModal(this.id); });
});