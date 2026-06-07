// Paytm InsureTech & Vodafone Qatar Back Office Core Engine
const STATE_SEED = {
  activeRole: 'Super Admin',
  currentUser: { name: 'Salem Al-Marri', email: 'salem@vfq.qa' },
  notifications: [
    { id: 1, title: 'API Gateway Outage', desc: 'Daman Health quote API gateway latency exceeded 1500ms.', time: '10 mins ago', type: 'error', read: false },
    { id: 2, title: 'SLA Outage Warning', desc: 'QatarGIC Quote service latency took 2.4s.', time: '25 mins ago', type: 'warning', read: false },
    { id: 3, title: 'AML High Risk Index', desc: 'Claim CLM-80234 flagged with threat index 92.', time: '1 hour ago', type: 'error', read: false }
  ],
  products: [
    { id: 1, name: 'Motor Comprehensive Plus', type: 'Motor', insurer: 'QatarGIC, Qatar Insurance Company', pricing: 'Realtime API fetched', minAge: 18, maxAge: 65, exclusions: 'Track racing, Commercial passenger transport', status: 'Live', lastModified: '2026-06-05', aiUnderwriting: true, addons: [{name: 'Roadside Assistance', price: 150, type: 'flat'}, {name: 'Zero Depreciation Coverage', price: 10, type: 'percent'}] },
    { id: 2, name: 'VFQ Family Shield', type: 'Health', insurer: 'Daman Health, Seib Insurance', pricing: 'Dynamic Underwriting', minAge: 1, maxAge: 70, exclusions: 'Congenital diseases, elective surgeries', status: 'Live', lastModified: '2026-06-02', aiUnderwriting: true, addons: [{name: 'Dental Tier 1 Extension', price: 300, type: 'flat'}, {name: 'Optical Care coverage', price: 200, type: 'flat'}] },
    { id: 3, name: 'SafeTravel Qatar', type: 'Travel', insurer: 'Qatar Insurance Company', pricing: 'Fixed Premium', minAge: 1, maxAge: 85, exclusions: 'Skiing activities, Lost currency', status: 'Live', lastModified: '2026-05-28', aiUnderwriting: false, addons: [{name: 'Ski & Winter Activities Rider', price: 75, type: 'flat'}] },
    { id: 4, name: 'VFQ Smart Home Secure', type: 'Home', insurer: 'Al Khaleej Takaful Group', pricing: 'Fixed Premium', minAge: 21, maxAge: 99, exclusions: 'War zone structural damage', status: 'Draft', lastModified: '2026-06-06', aiUnderwriting: false, addons: [] }
  ],
  insurers: [
    { id: 'qgic', name: 'QatarGIC', type: 'API', license: 'QFC-2018-091', contact: 'ops@qgic.com.qa', sla: 1000, url: 'https://api.qgic.com.qa/v2/broker', auth: 'API Key', timeout: 2500, retries: 3, fallback: 'manual queue', commission: 12.0, frequency: 'Weekly', iban: 'QA42QNB0000000827384756', status: 'Active', ping: '150ms', p50: '142ms', p95: '290ms', success: '99.4%', lastSync: '2 mins ago' },
    { id: 'qic', name: 'Qatar Insurance Company', type: 'API', license: 'QFC-2012-004', contact: 'tech-support@qic.qa', sla: 1200, url: 'https://gateway.qic.qa/v1/insure', auth: 'OAuth 2.0', timeout: 3000, retries: 2, fallback: 'skip', commission: 10.5, frequency: 'Monthly', iban: 'QA90CBQ0000000192837465', status: 'Active', ping: '185ms', p50: '190ms', p95: '350ms', success: '98.8%', lastSync: '5 mins ago' },
    { id: 'alkhaleej', name: 'Al Khaleej Takaful Group', type: 'SFTP', license: 'QFC-2015-081', contact: 'reconcile@alkhaleej.qa', sla: 3000, url: 'sftp://upload.alkhaleej.qa/inbox', auth: 'API Key', timeout: 5000, retries: 5, fallback: 'manual queue', commission: 11.0, frequency: 'Daily', iban: 'QA11DIB0000000293847561', status: 'Active', ping: 'SFTP Status ok', p50: 'N/A', p95: 'N/A', success: '99.8%', lastSync: '1 hour ago' },
    { id: 'seib', name: 'Seib Insurance', type: 'API', license: 'QFC-2019-112', contact: 'info@seibinsurance.com', sla: 800, url: 'https://api.seib.qa/v1/quotes', auth: 'OAuth 2.0', timeout: 2000, retries: 3, fallback: 'skip', commission: 13.0, frequency: 'Weekly', iban: 'QA88MAS0000000736452819', status: 'Active', ping: '120ms', p50: '110ms', p95: '210ms', success: '99.6%', lastSync: '12 mins ago' },
    { id: 'daman', name: 'Daman Health', type: 'API', license: 'QFC-2020-003', contact: 'ops@damanhealth.qa', sla: 1500, url: 'https://api.damanhealth.qa/v1/partner', auth: 'API Key', timeout: 4000, retries: 1, fallback: 'error', commission: 15.0, frequency: 'Monthly', iban: 'QA22AHB0000000384729182', status: 'Degraded', ping: '920ms', p50: '880ms', p95: '1890ms', success: '92.4%', lastSync: '1 min ago' }
  ],
  users: [
    { id: 1, name: 'Salem Al-Marri', email: 'salem@vfq.qa', dept: 'Core IT Operations', role: 'Super Admin', 2fa: 'enforce', status: 'Active', lastActive: 'Today, 18:02' },
    { id: 2, name: 'Aisha Al-Thani', email: 'aisha@vfq.qa', dept: 'Insurance Brokerage', role: 'Product Admin', 2fa: 'enforce', status: 'Active', lastActive: 'Yesterday, 15:40' },
    { id: 3, name: 'Nasser Al-Khelaifi', email: 'nasser@vfq.qa', dept: 'Finance & Accounts', role: 'Finance Admin', 2fa: 'enforce', status: 'Active', lastActive: 'Today, 17:15' },
    { id: 4, name: 'Fatma Al-Sayed', email: 'fatma@vfq.qa', dept: 'Legal & AML', role: 'Compliance Admin', 2fa: 'enforce', status: 'Active', lastActive: 'Today, 18:22' },
    { id: 5, name: 'Omar Farooq', email: 'omar@vfq.qa', dept: 'Operations & Claims', role: 'Claims Admin', 2fa: 'optional', status: 'Active', lastActive: '3 days ago' },
    { id: 6, name: 'Khalid Hassan', email: 'khalid@vfq.qa', dept: 'Customer Exception Team', role: 'Ops Agent', 2fa: 'enforce', status: 'Active', lastActive: 'Today, 14:10' },
    { id: 7, name: 'Mariam Al-Jaber', email: 'mariam@vfq.qa', dept: 'Customer Operations', role: 'Ops Agent', 2fa: 'optional', status: 'Inactive', lastActive: '2 weeks ago' }
  ],
  roles: {
    'Super Admin': { Dashboard: 'View', Products: 'Publish', Insurers: 'Suspend', Users: 'Deactivate', 'Audit Logs': 'Export', Finance: 'Export', Fraud: 'Escalate' },
    'Product Admin': { Dashboard: 'View', Products: 'Publish', Insurers: 'View', Users: 'View', 'Audit Logs': 'View', Finance: 'View', Fraud: 'View' },
    'Finance Admin': { Dashboard: 'View', Products: 'View', Insurers: 'View', Users: 'View', 'Audit Logs': 'View', Finance: 'Export', Fraud: 'View' },
    'Compliance Admin': { Dashboard: 'View', Products: 'View', Insurers: 'View', Users: 'View', 'Audit Logs': 'Export', Finance: 'View', Fraud: 'View' },
    'Claims Admin': { Dashboard: 'View', Products: 'View', Insurers: 'View', Users: 'View', 'Audit Logs': 'View', Finance: 'View', Fraud: 'Escalate' },
    'Ops Agent': { Dashboard: 'View', Products: 'View', Insurers: 'View', Users: 'View', 'Audit Logs': 'No Access', Finance: 'No Access', Fraud: 'View' }
  },
  auditLogs: [
    { timestamp: '2026-06-07 18:22:10', user: 'Fatma Al-Sayed (Compliance Admin)', action: 'Export', module: 'Audit Logs', entity: 'Audit CSV Export', prevVal: 'N/A', newVal: 'Triggered CSV export for May logs', ip: '192.168.10.45' },
    { timestamp: '2026-06-07 18:02:11', user: 'Salem Al-Marri (Super Admin)', action: 'Login', module: 'Dashboard', entity: 'User Session', prevVal: 'Session Idle', newVal: 'Logged in securely with 2FA token', ip: '192.168.10.12' },
    { timestamp: '2026-06-07 17:40:02', user: 'Nasser Al-Khelaifi (Finance Admin)', action: 'Update', module: 'Finance', entity: 'Policy: POL-29384', prevVal: 'Status: Pending', newVal: 'Status: Settled (Manual Settlement Check)', ip: '192.168.10.88' },
    { timestamp: '2026-06-07 15:40:15', user: 'Aisha Al-Thani (Product Admin)', action: 'Create', module: 'Products', entity: 'Product: VFQ Smart Home Secure', prevVal: 'N/A', newVal: 'Created Draft package for home protection', ip: '192.168.11.23' },
    { timestamp: '2026-06-07 14:30:00', user: 'System (Alert Engine)', action: 'Override', module: 'Insurers', entity: 'Insurer: Daman Health', prevVal: 'Status: Active', newVal: 'Status: Degraded (Quote Latency > 1500ms)', ip: '127.0.0.1' },
    { timestamp: '2026-06-07 11:15:32', user: 'Aisha Al-Thani (Product Admin)', action: 'Update', module: 'Products', entity: 'Product: Motor Comprehensive Plus', prevVal: 'Base Premium: Dynamic API', newVal: 'Toggled Zero-Depreciation add-on percent calculation', ip: '192.168.11.23' }
  ],
  reconciliation: [
    { policyId: 'POL-00234', insurer: 'QatarGIC', product: 'Motor Comprehensive Plus', premium: 3500, expected: 3500, commission: 420.00, date: '2026-06-07', status: 'Settled' },
    { policyId: 'POL-00235', insurer: 'Qatar Insurance Company', product: 'SafeTravel Qatar', premium: 150, expected: 150, commission: 15.75, date: '2026-06-07', status: 'Settled' },
    { policyId: 'POL-00236', insurer: 'Daman Health', product: 'VFQ Family Shield', premium: 1800, expected: 1800, commission: 270.00, date: '2026-06-07', status: 'Pending Settlement' },
    { policyId: 'POL-00237', insurer: 'Al Khaleej Takaful Group', product: 'SafeTravel Qatar', premium: 150, expected: 150, commission: 16.50, date: '2026-06-06', status: 'Settled' },
    { policyId: 'POL-00238', insurer: 'QatarGIC', product: 'Motor Comprehensive Plus', premium: 4200, expected: 4500, commission: 504.00, date: '2026-06-06', status: 'Discrepancy' },
    { policyId: 'POL-00239', insurer: 'Seib Insurance', product: 'VFQ Family Shield', premium: 2200, expected: 2200, commission: 286.00, date: '2026-06-06', status: 'Settled' },
    { policyId: 'POL-00240', insurer: 'Qatar Insurance Company', product: 'Motor Comprehensive Plus', premium: 3200, expected: 3200, commission: 336.00, date: '2026-06-05', status: 'Settled' },
    { policyId: 'POL-00241', insurer: 'Al Khaleej Takaful Group', product: 'Motor Comprehensive Plus', premium: 4800, expected: 4800, commission: 528.00, date: '2026-06-05', status: 'Pending Settlement' }
  ],
  fraudQueue: [
    { caseId: 'CLM-80234', name: 'Khalid Al-Kuwari', QID: 'QA-198829472', reason: 'AML Watchlist Match & High Risk IP Block', score: 92, status: 'Pending Review', date: '2026-06-07 16:30', insurer: 'QatarGIC', product: 'Motor Comprehensive Plus', premium: 6500 },
    { caseId: 'POL-90235', name: 'John Doe', QID: 'QA-294738592', reason: 'Velocity Check - 3 policies issued in 10 mins', score: 85, status: 'Under Review', date: '2026-06-07 17:10', insurer: 'Qatar Insurance Company', product: 'SafeTravel Qatar', premium: 150 },
    { caseId: 'CLM-79883', name: 'Aisha Al-Harami', QID: 'QA-290039485', reason: 'Device Fingerprint Match to prior fraud claimant', score: 78, status: 'Pending Review', date: '2026-06-06 12:15', insurer: 'Daman Health', product: 'VFQ Family Shield', premium: 2500 },
    { caseId: 'POL-69384', name: 'Ahmed Al-Thani', QID: 'QA-199482938', reason: 'Risk Score Override flag - High IDV car valuation', score: 65, status: 'Cleared', date: '2026-06-06 09:20', insurer: 'Seib Insurance', product: 'Motor Comprehensive Plus', premium: 12000 },
    { caseId: 'CLM-78229', name: 'Mustafa Salem', QID: 'QA-289472648', reason: 'Foreign country AML sanction list fuzzy check', score: 55, status: 'Escalated', date: '2026-06-05 14:40', insurer: 'Al Khaleej Takaful Group', product: 'SafeTravel Qatar', premium: 300 }
  ],
  fraudRules: [
    { name: 'Velocity Check Threshold', desc: 'Number of quotes/issuances within 5 minutes', threshold: 4, unit: 'attempts', enabled: true },
    { name: 'AML watchlist match trigger', desc: 'Fuzzy matching on government blacklists', threshold: 85, unit: '% match', enabled: true },
    { name: 'Device Fingerprint Blacklist', desc: 'Hardware ID matches flagged device', threshold: 1, unit: 'match', enabled: true },
    { name: 'Suspicious Premium Value Jump', desc: 'Premium variation from average quote index', threshold: 40, unit: '% variance', enabled: false }
  ],
  blacklist: [
    { item: 'QA-988374619', type: 'QID', addedBy: 'Fatma Al-Sayed', date: '2026-06-05' },
    { item: '+974 5544 3322', type: 'Phone', addedBy: 'Fatma Al-Sayed', date: '2026-06-06' }
  ],
  packageConfig: {
    themeColor: '#00C2A8',
    discount: 15,
    minPremium: 400,
    maxLimit: 2000000,
    selectedProducts: [1, 2]
  }
};

class VFQConsoleApp {
  constructor() {
    this.loadState();
    this.activeScreen = 'dashboard';
    this.activeSubSections = {
      products: 'catalog',
      users: 'users-list',
      finance: 'recon-dash',
      fraud: 'fraud-queue'
    };
    this.insurerSubTab = 'profile';
    this.selectedFraudCase = null;
  }

  loadState() {
    const stored = localStorage.getItem('vfq_insuretech_state_v3');
    if (stored) {
      try {
        this.state = JSON.parse(stored);
        return;
      } catch (e) {
        console.error('State parse failed. Reverting to seed.', e);
      }
    }
    this.state = JSON.parse(JSON.stringify(STATE_SEED));
    this.state.activeRole = 'Super Admin';
    this.saveState();
  }

  saveState() {
    localStorage.setItem('vfq_insuretech_state_v3', JSON.stringify(this.state));
  }

  init() {
    this.bindEvents();
    this.applyRBAC();
    this.renderAll();
    this.showToast('VFQ Config Console Loaded Successfully!', 'success');
  }

  bindEvents() {
    // Intercept navbar clicks correctly even on child SVG/span elements
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const currentItem = e.target.closest('.nav-item');
        if (currentItem && currentItem.dataset.screen) {
          this.navigateTo(currentItem.dataset.screen);
        }
      });
    });

    // Sidebar collapse/expand
    const sidebarToggle = document.getElementById('sidebar-toggle');
    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', () => {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('collapsed');
        if (sidebar.classList.contains('collapsed')) {
          sidebarToggle.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:18px;height:18px;">
              <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 4.5l7.5 7.5-7.5 7.5m-6-15l7.5 7.5-7.5 7.5" />
            </svg>
          `;
        } else {
          sidebarToggle.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:18px;height:18px;">
              <path stroke-linecap="round" stroke-linejoin="round" d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5" />
            </svg>
          `;
        }
      });
    }

    // Role switcher dropdown
    // Role switcher dropdown
    const roleBtn = document.getElementById('role-btn');
    const roleDropdown = document.getElementById('role-dd');
    if (roleBtn && roleDropdown) {
      roleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        roleDropdown.style.display = roleDropdown.style.display === 'flex' ? 'none' : 'flex';
        const notifPanel = document.getElementById('notif-panel');
        if (notifPanel) notifPanel.style.display = 'none';
      });
    }

    // Notification dropdown
    const notiWrapper = document.getElementById('notif-wrap');
    const notiDropdown = document.getElementById('notif-panel');
    if (notiWrapper && notiDropdown) {
      notiWrapper.addEventListener('click', (e) => {
        e.stopPropagation();
        notiDropdown.style.display = notiDropdown.style.display === 'flex' ? 'none' : 'flex';
        if (roleDropdown) roleDropdown.style.display = 'none';
      });
    }

    document.addEventListener('click', () => {
      if (roleDropdown) roleDropdown.style.display = 'none';
      if (notiDropdown) notiDropdown.style.display = 'none';
    });

    // Role select items click handlers
document.querySelectorAll('.role-opt').forEach(item => {
  item.addEventListener('click', (e) => {
    const role = e.target.closest('.role-opt').dataset.role;
    if (role) this.switchRole(role);
  });
});

    // Subtabs routing inside sections
    document.querySelectorAll('.subnav-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        const clickedTab = e.target.closest('.subnav-tab');
        const parentSection = clickedTab.closest('.screen-section').id.replace('screen-', '');
        const targetSub = clickedTab.dataset.sub;
        this.switchSubnav(parentSection, targetSub, clickedTab);
      });
    });

    // Search filtration input handlers
    const productSearch = document.getElementById('product-search-input');
    if (productSearch) {
      productSearch.addEventListener('keyup', () => this.filterProducts());
    }

    const insurerSearch = document.getElementById('insurer-search-input');
    if (insurerSearch) {
      insurerSearch.addEventListener('keyup', () => this.filterInsurers());
    }

    const userSearch = document.getElementById('user-search-input');
    const roleFilter = document.getElementById('user-role-filter');
    if (userSearch) userSearch.addEventListener('keyup', () => this.filterUsers());
    if (roleFilter) roleFilter.addEventListener('change', () => this.filterUsers());

    // Quick Actions clicks hooks
    const actionAddInsurer = document.getElementById('action-add-insurer-btn');
    if (actionAddInsurer) actionAddInsurer.addEventListener('click', () => this.showAddInsurerModal());

    const actionCreateUser = document.getElementById('action-create-user-btn');
    if (actionCreateUser) actionCreateUser.addEventListener('click', () => this.showCreateUserModal());

    const actionViewSla = document.getElementById('action-view-sla-btn');
    if (actionViewSla) actionViewSla.addEventListener('click', () => this.highlightSlaCard());

    const actionDownloadRecon = document.getElementById('action-download-recon-btn');
    if (actionDownloadRecon) actionDownloadRecon.addEventListener('click', () => this.triggerExport('Premium Reconciliation Report'));

    // Catalogue buttons
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductBtn) addProductBtn.addEventListener('click', () => this.showEditProductDrawer(null));

    const saveBundleBtn = document.getElementById('save-bundle-config-btn');
    if (saveBundleBtn) saveBundleBtn.addEventListener('click', () => this.savePackageConfig());

    // Package previews triggers
    const discountRange = document.getElementById('package-discount');
    if (discountRange) {
      discountRange.addEventListener('input', (e) => {
        document.getElementById('package-discount-val').innerText = e.target.value + '%';
        this.updatePackagePreview();
      });
    }
    const minPrem = document.getElementById('package-min-prem');
    const maxLimit = document.getElementById('package-max-limit');
    const themeSelect = document.getElementById('package-theme-color');
    if (minPrem) minPrem.addEventListener('change', () => this.updatePackagePreview());
    if (maxLimit) maxLimit.addEventListener('change', () => this.updatePackagePreview());
    if (themeSelect) themeSelect.addEventListener('change', () => this.updatePackagePreview());

    // Sandbox API Gateway testing tool
    const testConnBtn = document.getElementById('test-connection-btn');
    if (testConnBtn) testConnBtn.addEventListener('click', () => this.runGatewaySandboxTest());

    // Deactivation buttons
    const bulkDeactBtn = document.getElementById('bulk-deactivate-btn');
    if (bulkDeactBtn) bulkDeactBtn.addEventListener('click', () => this.bulkDeactivateUsers());

    const userBulkCheckbox = document.getElementById('user-bulk-select-all');
    if (userBulkCheckbox) {
      userBulkCheckbox.addEventListener('click', (e) => {
        document.querySelectorAll('input[name="user-select-row"]').forEach(chk => {
          if (!chk.disabled) chk.checked = e.target.checked;
        });
      });
    }

    const createUserFormBtn = document.getElementById('save-user-form-btn');
    if (createUserFormBtn) createUserFormBtn.addEventListener('click', () => this.saveUserForm());

    const saveRbacBtn = document.getElementById('save-rbac-matrix-btn');
    if (saveRbacBtn) saveRbacBtn.addEventListener('click', () => this.saveRBACMatrix());

    // Audit logs filtration triggers
    const auditApply = document.getElementById('audit-apply-filters-btn');
    const auditReset = document.getElementById('audit-reset-filters-btn');
    if (auditApply) auditApply.addEventListener('click', () => this.renderAuditLogs());
    if (auditReset) auditReset.addEventListener('click', () => this.resetAuditFilters());

    const csvBtn = document.getElementById('audit-export-csv-btn');
    const pdfBtn = document.getElementById('audit-export-pdf-btn');
    if (csvBtn) csvBtn.addEventListener('click', () => this.triggerExport('Audit Trail CSV'));
    if (pdfBtn) pdfBtn.addEventListener('click', () => this.triggerExport('Audit Trail PDF'));

    // Reconciliation
    const reconIns = document.getElementById('recon-insurer-filter');
    const reconStat = document.getElementById('recon-status-filter');
    if (reconIns) reconIns.addEventListener('change', () => this.filterReconTable());
    if (reconStat) reconStat.addEventListener('change', () => this.filterReconTable());

    const reconExportBtn = document.getElementById('recon-export-btn');
    if (reconExportBtn) reconExportBtn.addEventListener('click', () => this.triggerExport('Reconciliations Excel Spreadsheet'));

    const fileUploader = document.getElementById('recon-drag-zone');
    if (fileUploader) {
      fileUploader.addEventListener('click', () => this.simulateFileUpload());
    }

    // Fraud rules save
    const saveFraudRulesBtn = document.getElementById('save-fraud-rules-btn');
    if (saveFraudRulesBtn) saveFraudRulesBtn.addEventListener('click', () => this.saveFraudRules());

    const addBlacklistBtn = document.getElementById('add-blacklist-btn');
    if (addBlacklistBtn) addBlacklistBtn.addEventListener('click', () => this.addToBlacklist());

    const clearNotificationsBtn = document.getElementById('clear-notif-btn');
    if (clearNotificationsBtn) clearNotificationsBtn.addEventListener('click', () => this.clearNotifications());
  }

  navigateTo(screenId) {
    this.activeScreen = screenId;
    
    // Update active nav state classes
    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.dataset.screen === screenId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    const titleMap = {
      dashboard: 'Dashboard / Platform Health',
      products: 'Products & Pricing Catalogues',
      insurers: 'Insurers Integration Hub',
      users: 'User & Roles Matrix Config',
      audit: 'Compliance Audit trails',
      finance: 'Premium Reconciliation & Finance',
      fraud: 'Fraud Review & Risk Centers'
    };
    document.getElementById('breadcrumb-current').innerText = titleMap[screenId] || screenId;

    // Toggle panels
    document.querySelectorAll('.screen-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById('rbac-blocked-view').style.display = 'none';

    // Verify access levels scope
    const role = this.state.activeRole;
    const pagePermissions = this.state.roles[role];
    const screenKeyMap = {
      dashboard: 'Dashboard',
      products: 'Products',
      insurers: 'Insurers',
      users: 'Users',
      audit: 'Audit Logs',
      finance: 'Finance',
      fraud: 'Fraud'
    };
    const permissionScopeName = screenKeyMap[screenId];
    const accessScopeLevel = pagePermissions[permissionScopeName];

    if (accessScopeLevel === 'No Access') {
      document.getElementById('rbac-blocked-msg').innerText = `Your role ${role} does not possess permissions to access the ${permissionScopeName} panel.`;
      document.getElementById('rbac-blocked-view').style.display = 'flex';
    } else {
      const screenSection = document.getElementById(`screen-${screenId}`);
      if (screenSection) {
        screenSection.classList.add('active');
        this.renderScreen(screenId);
      }
    }
  }

  switchSubnav(screenKey, subKey, clickedTab) {
    this.activeSubSections[screenKey] = subKey;
    clickedTab.closest('.subnav-tabs').querySelectorAll('.subnav-tab').forEach(t => t.classList.remove('active'));
    clickedTab.classList.add('active');

    if (screenKey === 'products') {
      document.getElementById('sub-products-catalog').style.display = subKey === 'catalog' ? 'block' : 'none';
      document.getElementById('sub-products-package').style.display = subKey === 'package' ? 'block' : 'none';
    } else if (screenKey === 'users') {
      document.getElementById('sub-users-list').style.display = subKey === 'users-list' ? 'block' : 'none';
      document.getElementById('sub-users-roles').style.display = subKey === 'roles-config' ? 'block' : 'none';
    } else if (screenKey === 'finance') {
      document.getElementById('sub-finance-recon').style.display = subKey === 'recon-dash' ? 'block' : 'none';
      document.getElementById('sub-finance-settlement').style.display = subKey === 'settlement-mgmt' ? 'block' : 'none';
    } else if (screenKey === 'fraud') {
      document.getElementById('sub-fraud-queue').style.display = subKey === 'fraud-queue' ? 'block' : 'none';
      document.getElementById('sub-fraud-rules').style.display = subKey === 'fraud-rules' ? 'block' : 'none';
    }

    this.renderScreen(screenKey);
  }

  switchRole(roleName) {
    this.state.activeRole = roleName;
    
    const profileMap = {
      'Super Admin': { name: 'Salem Al-Marri', initials: 'SA' },
      'Product Admin': { name: 'Aisha Al-Thani', initials: 'AA' },
      'Finance Admin': { name: 'Nasser Al-Khelaifi', initials: 'NK' },
      'Compliance Admin': { name: 'Fatma Al-Sayed', initials: 'FS' },
      'Claims Admin': { name: 'Omar Farooq', initials: 'OF' },
      'Ops Agent': { name: 'Khalid Hassan', initials: 'KH' }
    };
    const operatorProfile = profileMap[roleName] || { name: 'External Operator', initials: 'EO' };

    document.getElementById('active-role-display').innerText = roleName;
    document.getElementById('user-display-name').innerText = operatorProfile.name;
    document.getElementById('user-display-role').innerText = roleName;
    document.getElementById('user-avatar-initials').innerText = operatorProfile.initials;

    document.querySelectorAll('.role-dropdown-item').forEach(item => {
      if (item.dataset.role === roleName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    this.showToast(`Switched Role: ${roleName}`, 'success');
    this.logSystemEvent('Login', 'Dashboard', 'Operator Session', 'N/A', `Role changed to ${roleName}`);

    this.applyRBAC();
    this.navigateTo(this.activeScreen);
  }

  applyRBAC() {
    const role = this.state.activeRole;
    const pagePerms = this.state.roles[role] || {};

    const canConfigProducts = pagePerms['Products'] === 'Publish';
    const canSuspendInsurers = pagePerms['Insurers'] === 'Suspend';
    const canManageUsers = pagePerms['Users'] === 'Deactivate';

    const dashAddInsurer = document.getElementById('action-add-insurer-btn');
    const dashCreateUser = document.getElementById('action-create-user-btn');
    if (dashAddInsurer) dashAddInsurer.style.display = canSuspendInsurers ? 'flex' : 'none';
    if (dashCreateUser) dashCreateUser.style.display = canManageUsers ? 'flex' : 'none';

    const catalogAddBtn = document.getElementById('add-product-btn');
    if (catalogAddBtn) catalogAddBtn.style.display = canConfigProducts ? 'inline-flex' : 'none';

    const isFinance = (role === 'Finance Admin' || role === 'Super Admin');
    const bankIBANField = document.getElementById('edit-ins-iban');
    const bankDeniedAlert = document.getElementById('bank-detail-masked-text');
    if (bankIBANField && bankDeniedAlert) {
      if (isFinance) {
        bankIBANField.style.display = 'block';
        bankDeniedAlert.style.display = 'none';
      } else {
        bankIBANField.style.display = 'none';
        bankDeniedAlert.style.display = 'block';
      }
    }

    const insurerOnboardBtn = document.getElementById('onboard-insurer-btn');
    if (insurerOnboardBtn) insurerOnboardBtn.style.display = canSuspendInsurers ? 'inline-flex' : 'none';

    const usersCreateBtn = document.getElementById('create-user-btn');
    const usersBulkDeactBtn = document.getElementById('bulk-deactivate-btn');
    if (usersCreateBtn) usersCreateBtn.style.display = canManageUsers ? 'inline-flex' : 'none';
    if (usersBulkDeactBtn) usersBulkDeactBtn.style.display = canManageUsers ? 'inline-flex' : 'none';
  }

  logSystemEvent(action, module, entity, prevVal, newVal) {
    const actor = `${document.getElementById('user-display-name').innerText} (${this.state.activeRole})`;
    const logItem = {
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      user: actor,
      action: action,
      module: module,
      entity: entity,
      prevVal: prevVal,
      newVal: newVal,
      ip: `192.168.10.${Math.floor(Math.random() * 240 + 10)}`
    };
    this.state.auditLogs.unshift(logItem);
    this.saveState();
  }

  showToast(message, type = 'accent') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let indicatorColor = 'var(--accent-teal)';
    if (type === 'error') indicatorColor = 'var(--danger-red)';
    else if (type === 'warning') indicatorColor = 'var(--warning-amber)';
    else if (type === 'success') indicatorColor = 'var(--success-green)';

    toast.innerHTML = `
      <div style="width: 8px; height: 8px; border-radius: 50%; background-color: ${indicatorColor}; flex-shrink:0;"></div>
      <span style="font-size: 13px; font-weight: 500;">${message}</span>
    `;
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'toastIn 0.3s reverse';
      toast.addEventListener('animationend', () => toast.remove());
    }, 3200);
  }

  renderAll() {
    this.renderNotifications();
    this.navigateTo(this.activeScreen);
  }

  renderNotifications() {
    const countBadge = document.getElementById('noti-badge-count');
    const listContainer = document.getElementById('noti-items-list');
    const unreadCount = this.state.notifications.filter(n => !n.read).length;

    if (countBadge) {
      countBadge.innerText = unreadCount;
      countBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }

    if (!listContainer) return;
    if (this.state.notifications.length === 0) {
      listContainer.innerHTML = `<div style="padding:18px; text-align:center; color:var(--text-muted); font-size:12.5px;">No notifications.</div>`;
      return;
    }

    listContainer.innerHTML = this.state.notifications.map(n => `
      <div class="noti-item" onclick="app.readNotification(${n.id})">
        <div class="noti-title-row">
          <span style="color: ${n.type === 'error' ? 'var(--danger-red)' : n.type === 'warning' ? 'var(--warning-amber)' : 'var(--text-main)'}; font-weight: 600;">${n.title}</span>
          ${!n.read ? '<span style="width:6px; height:6px; border-radius:50%; background:var(--accent-teal); flex-shrink:0;"></span>' : ''}
        </div>
        <div class="noti-desc">${n.desc}</div>
        <div class="noti-time">${n.time}</div>
      </div>
    `).join('');
  }

  readNotification(id) {
    const item = this.state.notifications.find(n => n.id === id);
    if (item) {
      item.read = true;
      this.saveState();
      this.renderNotifications();
    }
  }

  clearNotifications() {
    this.state.notifications = [];
    this.saveState();
    this.renderNotifications();
    this.showToast('Cleared notifications console', 'success');
  }

  renderScreen(screenId) {
    if (screenId === 'dashboard') this.renderDashboard();
    else if (screenId === 'products') {
      if (this.activeSubSections.products === 'catalog') this.renderProductsCatalog();
      else this.renderPackageBuilder();
    }
    else if (screenId === 'insurers') this.renderInsurers();
    else if (screenId === 'users') {
      if (this.activeSubSections.users === 'users-list') this.renderUsersList();
      else this.renderRBACMatrix();
    }
    else if (screenId === 'audit') this.renderAuditLogs();
    else if (screenId === 'finance') {
      if (this.activeSubSections.finance === 'recon-dash') this.renderReconTable();
      else this.renderSettlements();
    }
    else if (screenId === 'fraud') {
      if (this.activeSubSections.fraud === 'fraud-queue') this.renderFraudQueue();
      else this.renderFraudRules();
    }
  }

  // ================= SCREEN 1: DASHBOARD =================
  renderDashboard() {
    const tilesContainer = document.getElementById('dashboard-insurer-tiles');
    if (tilesContainer) {
      tilesContainer.innerHTML = this.state.insurers.map(i => {
        let badgeStyleClass = 'live';
        if (i.status === 'Suspended') badgeStyleClass = 'suspended';
        else if (i.status === 'Degraded') badgeStyleClass = 'degraded';
        else if (i.status === 'Inactive') badgeStyleClass = 'down';

        return `
          <div class="insurer-tile">
            <div class="insurer-tile-header">
              <span class="insurer-name-label">${i.name}</span>
              <span class="status-badge ${badgeStyleClass}">${i.status}</span>
            </div>
            <div class="insurer-stats-rows">
              <div class="insurer-stats-row">
                <span>Connection Health:</span>
                <span class="insurer-stats-val">${i.ping}</span>
              </div>
              <div class="insurer-stats-row">
                <span>Avg Quote Speed (P50):</span>
                <span class="insurer-stats-val">${i.p50}</span>
              </div>
              <div class="insurer-stats-row">
                <span>Last Gateway Sync:</span>
                <span class="insurer-stats-val">${i.lastSync}</span>
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px; border-top: 1px solid var(--border-gray); padding-top:8px;">
              <button class="ping-btn" onclick="app.pingInsurerGateway('${i.id}')">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width: 11px; height: 11px;">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
                Sync API
              </button>
              <span style="font-size:10px; color:var(--text-muted); font-weight:700;">Success Rate: ${i.success}</span>
            </div>
          </div>
        `;
      }).join('');
    }

    const feedContainer = document.getElementById('dashboard-activity-feed');
    if (feedContainer) {
      feedContainer.innerHTML = this.state.auditLogs.slice(0, 15).map(log => {
        let indicatorClass = 'var(--accent-teal)';
        let indicatorBg = 'var(--accent-light)';
        if (log.action === 'Create') { indicatorClass = 'var(--success-green)'; indicatorBg = 'var(--success-light)'; }
        else if (log.action === 'Delete' || log.action === 'Override') { indicatorClass = 'var(--danger-red)'; indicatorBg = 'var(--danger-light)'; }
        else if (log.action === 'Update') { indicatorClass = 'var(--warning-amber)'; indicatorBg = 'var(--warning-light)'; }

        return `
          <div class="activity-item" onclick="app.showActivityPayloadInspector('${log.timestamp}')">
            <div class="activity-indicator" style="background: ${indicatorBg}; color: ${indicatorClass};">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width:14px; height:14px;">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 11.517 1.284l-.518.258m0-1.522l.518-.258m0 0a.75.75 0 011.077.988l-.517.258m-1.077-.988l.518.258m0 0a.75.75 0 011.077.988l-.517.258" />
              </svg>
            </div>
            <div class="activity-info">
              <div class="activity-meta-row">
                <span class="activity-user-actor">${log.user}</span>
                <span class="activity-timestamp">${log.timestamp}</span>
              </div>
              <div class="activity-desc-body">
                <strong>${log.action}</strong> on <strong>${log.module}</strong> &mdash; ${log.entity}
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  pingInsurerGateway(id) {
    const ins = this.state.insurers.find(i => i.id === id);
    if (ins) {
      if (ins.status === 'Suspended') {
        this.showToast(`Suspended insurer ${ins.name} gateway bypass.`, 'error');
        return;
      }
      this.showToast(`Pinging API endpoints for ${ins.name}...`, 'accent');
      setTimeout(() => {
        ins.ping = Math.floor(Math.random() * 80 + 110) + 'ms';
        ins.lastSync = 'Just now';
        this.saveState();
        this.renderDashboard();
        this.showToast(`Gateway synchronization complete. Response time: ${ins.ping}`, 'success');
      }, 800);
    }
  }

  showActivityPayloadInspector(timestamp) {
    const log = this.state.auditLogs.find(l => l.timestamp === timestamp);
    if (log) {
      this.showToast(`Log changes: [${log.prevVal}] to [${log.newVal}]`, 'accent');
    }
  }

  highlightSlaCard() {
    const card = document.getElementById('kpi-sla-card');
    if (card) {
      card.style.borderColor = 'var(--danger-red)';
      card.style.boxShadow = '0 0 12px rgba(220, 38, 38, 0.2)';
      card.scrollIntoView({ behavior: 'smooth' });
      this.showToast('Breached Outages: Daman Health quote latency exceeded P95 thresholds (1890ms).', 'error');
      setTimeout(() => {
        card.style.borderColor = 'var(--border-gray)';
        card.style.boxShadow = 'var(--shadow-sm)';
      }, 3000);
    }
  }

  // ================= SCREEN 2: PRODUCTS CATALOGUE =================
  renderProductsCatalog() {
    const tbody = document.getElementById('products-table-body');
    if (!tbody) return;

    const role = this.state.activeRole;
    const canWrite = this.state.roles[role]['Products'] === 'Publish';

    tbody.innerHTML = this.state.products.map(p => `
      <tr>
        <td>
          <div style="font-weight: 700; font-family:'DM Sans', sans-serif;">${p.name}</div>
          <div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">Exclusions: ${p.exclusions.slice(0, 50)}...</div>
        </td>
        <td><span class="status-badge" style="background:#E0F2FE; color:#0369A1; font-weight:700;">${p.type}</span></td>
        <td><span style="font-weight:600;">${p.insurer}</span></td>
        <td><span class="status-badge" style="background:#F1F5F9; color:var(--text-main); font-weight:600;">${p.pricing}</span></td>
        <td>
          <span class="status-badge ${p.aiUnderwriting?'live':'suspended'}" style="font-size:10px;">
            ${p.aiUnderwriting?'AI UNDERWRITE':'RULES BASED'}
          </span>
        </td>
        <td>
          <label class="switch">
            <input type="checkbox" ${p.status === 'Live' ? 'checked' : ''} onchange="app.toggleProductStatus(${p.id}, this.checked)" ${!canWrite ? 'disabled' : ''}>
            <span class="slider"></span>
          </label>
        </td>
        <td>
          <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 11.5px;" onclick="app.showEditProductDrawer(${p.id})">
            ${canWrite ? 'Configure' : 'View Config'}
          </button>
        </td>
      </tr>
    `).join('');
  }

  toggleProductStatus(id, checked) {
    const prod = this.state.products.find(p => p.id === id);
    if (prod) {
      const old = prod.status;
      prod.status = checked ? 'Live' : 'Suspended';
      prod.lastModified = new Date().toISOString().slice(0, 10);
      this.saveState();
      this.logSystemEvent('Update', 'Products', `Product: ${prod.name}`, `Status: ${old}`, `Status: ${prod.status}`);
      this.showToast(`Product catalogue item ${prod.name} status updated to ${prod.status}`, 'success');
      this.renderProductsCatalog();
    }
  }

  filterProducts() {
    const val = document.getElementById('product-search-input').value.toLowerCase();
    const rows = document.querySelectorAll('#products-table-body tr');
    rows.forEach(r => {
      r.style.display = r.innerText.toLowerCase().includes(val) ? '' : 'none';
    });
  }

  showEditProductDrawer(id) {
    const drawer = document.getElementById('product-detail-drawer');
    const title = document.getElementById('product-drawer-title');
    const deleteBtn = document.getElementById('delete-prod-btn');
    
    const insurersDiv = document.getElementById('edit-prod-insurers');
    insurersDiv.innerHTML = this.state.insurers.map(i => `
      <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
        <input type="checkbox" name="edit-prod-insurer-check" value="${i.name}"> ${i.name}
      </label>
    `).join('');

    if (id) {
      title.innerText = 'Configure Product underwriting and pricing limits';
      deleteBtn.style.display = 'inline-flex';
      const p = this.state.products.find(prod => prod.id === id);
      
      document.getElementById('edit-prod-id').value = p.id;
      document.getElementById('edit-prod-name').value = p.name;
      document.getElementById('edit-prod-desc').value = p.name + ' plan parameters configured for Qatar portal.';
      document.getElementById('edit-prod-pricing-type').value = p.pricing;
      document.getElementById('edit-prod-base-premium').value = p.basePremium || 150;
      document.getElementById('edit-prod-min-age').value = p.minAge;
      document.getElementById('edit-prod-max-age').value = p.maxAge;
      document.getElementById('edit-prod-exclusions').value = p.exclusions;
      document.getElementById('edit-prod-ai-toggle').checked = p.aiUnderwriting;

      const assigned = p.insurer.split(', ').map(n => n.trim());
      document.querySelectorAll('input[name="edit-prod-insurer-check"]').forEach(c => {
        c.checked = assigned.includes(c.value);
      });

      this.renderAddonsInputs(p.addons || []);
    } else {
      title.innerText = 'Add custom insurance catalog listing';
      deleteBtn.style.display = 'none';
      document.getElementById('product-edit-form').reset();
      document.getElementById('edit-prod-id').value = '';
      this.renderAddonsInputs([]);
    }

    drawer.closest('.drawer-overlay').classList.add('active');

    const role = this.state.activeRole;
    const canWrite = this.state.roles[role]['Products'] === 'Publish';
    const fields = document.querySelectorAll('#product-edit-form input, #product-edit-form textarea, #product-edit-form select');
    fields.forEach(f => f.disabled = !canWrite);
    
    const saveBtn = document.querySelector('#product-detail-drawer .btn-primary');
    if (saveBtn) saveBtn.style.display = canWrite ? 'inline-flex' : 'none';
  }

  closeProductDrawer() {
    document.getElementById('product-detail-drawer').closest('.drawer-overlay').classList.remove('active');
  }

  renderAddonsInputs(addons) {
    const container = document.getElementById('product-addons-edit-list');
    container.innerHTML = addons.map(ad => `
      <div style="display:flex; gap:8px; align-items:center;" class="addon-row-item">
        <input type="text" class="form-control" placeholder="Addon Name" value="${ad.name}" required style="flex:2;">
        <input type="number" class="form-control" placeholder="Cost" value="${ad.price}" required style="flex:1;">
        <select class="form-control" style="flex:1.2;">
          <option value="flat" ${ad.type === 'flat' ? 'selected' : ''}>QAR Flat</option>
          <option value="percent" ${ad.type === 'percent' ? 'selected' : ''}>% Base</option>
        </select>
        <button class="btn btn-secondary" style="padding:6px; color:var(--danger-red);" onclick="this.closest('.addon-row-item').remove()">×</button>
      </div>
    `).join('');
  }

  addNewAddonInputRow() {
    const container = document.getElementById('product-addons-edit-list');
    const div = document.createElement('div');
    div.style.display = 'flex';
    div.style.gap = '8px';
    div.style.alignItems = 'center';
    div.className = 'addon-row-item';
    div.innerHTML = `
      <input type="text" class="form-control" placeholder="Addon Name" required style="flex:2;">
      <input type="number" class="form-control" placeholder="Cost" value="100" required style="flex:1;">
      <select class="form-control" style="flex:1.2;">
        <option value="flat">QAR Flat</option>
        <option value="percent">% Base</option>
      </select>
      <button class="btn btn-secondary" style="padding:6px; color:var(--danger-red);" onclick="this.closest('.addon-row-item').remove()">×</button>
    `;
    container.appendChild(div);
  }

  saveProductForm() {
    const id = document.getElementById('edit-prod-id').value;
    const name = document.getElementById('edit-prod-name').value;
    const pricing = document.getElementById('edit-prod-pricing-type').value;
    const exclusions = document.getElementById('edit-prod-exclusions').value;
    
    const checkedInsurers = [];
    document.querySelectorAll('input[name="edit-prod-insurer-check"]:checked').forEach(c => checkedInsurers.push(c.value));

    if (!name || checkedInsurers.length === 0) {
      this.showToast('Product Name and Insurer assignment are required.', 'error');
      return;
    }

    const addonsList = [];
    document.querySelectorAll('.addon-row-item').forEach(row => {
      const els = row.querySelectorAll('input, select');
      if (els[0].value) {
        addonsList.push({
          name: els[0].value,
          price: parseFloat(els[1].value) || 0,
          type: els[2].value
        });
      }
    });

    if (id) {
      const p = this.state.products.find(prod => prod.id === parseInt(id));
      const prevName = p.name;
      p.name = name;
      p.insurer = checkedInsurers.join(', ');
      p.pricing = pricing;
      p.exclusions = exclusions;
      p.minAge = parseInt(document.getElementById('edit-prod-min-age').value) || 18;
      p.maxAge = parseInt(document.getElementById('edit-prod-max-age').value) || 65;
      p.aiUnderwriting = document.getElementById('edit-prod-ai-toggle').checked;
      p.addons = addonsList;
      p.lastModified = new Date().toISOString().slice(0, 10);

      this.logSystemEvent('Update', 'Products', `Product: ${name}`, `Old Name: ${prevName}`, 'Saved settings updates');
    } else {
      const newProduct = {
        id: Date.now(),
        name: name,
        type: 'Custom',
        insurer: checkedInsurers.join(', '),
        pricing: pricing,
        exclusions: exclusions,
        minAge: parseInt(document.getElementById('edit-prod-min-age').value) || 18,
        maxAge: parseInt(document.getElementById('edit-prod-max-age').value) || 65,
        aiUnderwriting: document.getElementById('edit-prod-ai-toggle').checked,
        addons: addonsList,
        status: 'Live',
        lastModified: new Date().toISOString().slice(0, 10)
      };
      this.state.products.push(newProduct);
      this.logSystemEvent('Create', 'Products', `Product: ${name}`, 'N/A', `Added product with ${addonsList.length} addons`);
    }

    this.saveState();
    this.closeProductDrawer();
    this.renderProductsCatalog();
    this.showToast('Product specifications updated successfully!', 'success');
  }

  archiveProduct() {
    const id = document.getElementById('edit-prod-id').value;
    if (id) {
      const idx = this.state.products.findIndex(p => p.id === parseInt(id));
      if (idx > -1) {
        const name = this.state.products[idx].name;
        this.state.products.splice(idx, 1);
        this.saveState();
        this.logSystemEvent('Delete', 'Products', `Product: ${name}`, 'Active Catalogue', 'Archived product');
        this.closeProductDrawer();
        this.renderProductsCatalog();
        this.showToast(`Archived product ${name}`, 'success');
      }
    }
  }

  renderPackageBuilder() {
    const container = document.getElementById('package-products-list');
    if (!container) return;

    container.innerHTML = this.state.products.map(p => `
      <label style="display:flex; align-items:center; gap:8px; font-size:13px; cursor:pointer;">
        <input type="checkbox" name="package-product-select" value="${p.id}" ${this.state.packageConfig.selectedProducts.includes(p.id) ? 'checked' : ''} onchange="app.updatePackagePreview()">
        ${p.name}
      </label>
    `).join('');

    this.updatePackagePreview();
  }

  updatePackagePreview() {
    const discount = parseInt(document.getElementById('package-discount').value);
    const minPrem = parseInt(document.getElementById('package-min-prem').value);
    const maxLimit = parseInt(document.getElementById('package-max-limit').value);
    const theme = document.getElementById('package-theme-color').value;

    const phoneHeader = document.getElementById('preview-phone-header');
    if (phoneHeader) phoneHeader.style.backgroundColor = theme;

    const selectedIds = [];
    document.querySelectorAll('input[name="package-product-select"]:checked').forEach(c => selectedIds.push(parseInt(c.value)));

    const previewBody = document.getElementById('preview-phone-body');
    if (!previewBody) return;

    if (selectedIds.length === 0) {
      previewBody.innerHTML = `<div style="padding:40px 10px; text-align:center; color:var(--text-muted); font-size:12px;">No products selected.</div>`;
      return;
    }

    const filteredProducts = this.state.products.filter(p => selectedIds.includes(p.id));
    let totalBase = 0;

    let cardsHTML = filteredProducts.map(p => {
      const base = p.id === 1 ? 1200 : p.id === 2 ? 650 : p.id === 3 ? 150 : 500;
      totalBase += base;
      return `
        <div class="phone-card" style="border-left: 3px solid ${theme};">
          <div style="display:flex; justify-content:space-between; font-weight:700;">
            <span>${p.name}</span>
            <span>QAR ${base}</span>
          </div>
          <span class="phone-badge" style="background:var(--accent-light); color:var(--accent-teal);">${p.type} Plan</span>
        </div>
      `;
    }).join('');

    const finalPrice = Math.max(minPrem, Math.round(totalBase * (1 - discount / 100)));

    previewBody.innerHTML = `
      <div style="font-size:10px; font-weight:700; color:var(--text-muted); margin-bottom:4px;">VFQ EXCLUSIVE BUNDLE</div>
      ${cardsHTML}
      <div class="phone-card" style="background: ${theme}; color: white;">
        <div style="font-size:9px; text-transform:uppercase; font-weight:700; opacity:0.8;">Special Bundle Price</div>
        <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:2px;">
          <span style="font-size:18px; font-weight:700;">QAR ${finalPrice}</span>
          <span style="font-size:10.5px; text-decoration:line-through; opacity:0.7;">QAR ${totalBase}</span>
        </div>
        <div style="font-size:9px; margin-top:6px; background:rgba(255,255,255,0.15); padding:4px; border-radius:4px; text-align:center; font-weight:600;">
          Bundle Savings: ${discount}% applied
        </div>
      </div>
      <div style="font-size:8px; color:var(--text-muted); text-align:center; margin-top:8px;">
        Coverage limits capped up to QAR ${maxLimit.toLocaleString()}
      </div>
    `;
  }

  savePackageConfig() {
    const discount = parseInt(document.getElementById('package-discount').value);
    const minPrem = parseInt(document.getElementById('package-min-prem').value);
    const maxLimit = parseInt(document.getElementById('package-max-limit').value);
    const theme = document.getElementById('package-theme-color').value;

    const selectedIds = [];
    document.querySelectorAll('input[name="package-product-select"]:checked').forEach(c => selectedIds.push(parseInt(c.value)));

    this.state.packageConfig = {
      themeColor: theme,
      discount: discount,
      minPremium: minPrem,
      maxLimit: maxLimit,
      selectedProducts: selectedIds
    };
    this.saveState();
    this.logSystemEvent('Update', 'Products', 'Custom Multi-policy Bundle', 'N/A', `Pushed bundle with ${discount}% discount`);
    this.showToast('Multi-policy bundle rules published successfully to MyVodafone app!', 'success');
  }

  // ================= SCREEN 3: INSURERS HUB =================
  renderInsurers() {
    const tbody = document.getElementById('insurers-table-body');
    if (!tbody) return;

    const role = this.state.activeRole;
    const canWrite = this.state.roles[role]['Insurers'] === 'Suspend';

    tbody.innerHTML = this.state.insurers.map(i => {
      let badgeClass = 'live';
      if (i.status === 'Suspended') badgeClass = 'suspended';
      else if (i.status === 'Degraded') badgeClass = 'degraded';

      return `
        <tr>
          <td>
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="avatar-circle" style="width:28px; height:28px; background:var(--sidebar-navy); font-size:10px; font-weight:700;">${i.name.slice(0, 2)}</div>
              <div>
                <div style="font-weight:700; font-family:'DM Sans', sans-serif;">${i.name}</div>
                <div style="font-size:11px; color:var(--text-muted); margin-top:1px;">Contact: ${i.contact}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:600;">${i.license}</div>
            <div style="font-size:11px; color:var(--text-muted);">${i.type} Integration</div>
          </td>
          <td><span class="status-badge ${badgeClass}">${i.status}</span></td>
          <td>
            <div style="font-weight:700;">Latency: ${i.ping}</div>
            <div style="font-size:11px; color:var(--text-muted);">Threshold: ${i.sla}ms</div>
          </td>
          <td>
            <div style="font-weight:700; color:var(--success-green);">${i.success}</div>
            <div style="font-size:11px; color:var(--text-muted);">P95: ${i.p95}</div>
          </td>
          <td><span style="font-weight:700;">Comm: ${i.commission}%</span></td>
          <td>
            <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 11.5px;" onclick="app.showEditInsurerDrawer('${i.id}')">
              ${canWrite ? 'Configure' : 'View Config'}
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  filterInsurers() {
    const val = document.getElementById('insurer-search-input').value.toLowerCase();
    const rows = document.querySelectorAll('#insurers-table-body tr');
    rows.forEach(r => {
      r.style.display = r.innerText.toLowerCase().includes(val) ? '' : 'none';
    });
  }

  showEditInsurerDrawer(id) {
    const drawer = document.getElementById('insurer-detail-drawer');
    const title = document.getElementById('insurer-drawer-title');
    const ins = this.state.insurers.find(i => i.id === id);

    title.innerText = `Configure Insurer Access: ${ins.name}`;
    document.getElementById('edit-ins-id').value = ins.id;
    document.getElementById('edit-ins-name').value = ins.name;
    document.getElementById('edit-ins-license').value = ins.license;
    document.getElementById('edit-ins-contact').value = ins.contact;
    document.getElementById('edit-ins-sla-ms').value = ins.sla;
    document.getElementById('edit-ins-type').value = ins.type;
    document.getElementById('edit-ins-url').value = ins.url || '';
    document.getElementById('edit-ins-auth').value = ins.auth;
    document.getElementById('edit-ins-timeout').value = ins.timeout;
    document.getElementById('edit-ins-retries').value = ins.retries;
    document.getElementById('edit-ins-fallback').value = ins.fallback;
    document.getElementById('edit-ins-commission').value = ins.commission;
    document.getElementById('edit-ins-frequency').value = ins.frequency;
    document.getElementById('edit-ins-iban').value = ins.iban;

    document.getElementById('gateway-test-console').innerHTML = `Ready to ping live connection sandbox gateway. Click Test Connection to initiate REST verification...`;

    const suspendBtn = document.getElementById('suspend-ins-btn');
    if (ins.status === 'Suspended') {
      suspendBtn.innerText = 'Activate Insurer';
      suspendBtn.className = 'btn btn-primary';
    } else {
      suspendBtn.innerText = 'Suspend Insurer';
      suspendBtn.className = 'btn btn-danger';
    }

    this.switchInsurerSubTab('profile');
    drawer.closest('.drawer-overlay').classList.add('active');

    const role = this.state.activeRole;
    const canWrite = this.state.roles[role]['Insurers'] === 'Suspend';
    const fields = document.querySelectorAll('#insurer-edit-form input, #insurer-edit-form select');
    fields.forEach(f => {
      if (f.id === 'edit-ins-iban' && (role !== 'Finance Admin' && role !== 'Super Admin')) {
        f.disabled = true;
      } else {
        f.disabled = !canWrite;
      }
    });

    const saveBtn = document.querySelector('#insurer-detail-drawer .btn-primary');
    if (saveBtn) saveBtn.style.display = canWrite ? 'inline-flex' : 'none';
    if (suspendBtn) suspendBtn.style.display = canWrite ? 'inline-flex' : 'none';
  }

  switchInsurerSubTab(tab) {
    this.insurerSubTab = tab;
    document.querySelectorAll('#insurer-detail-drawer .subnav-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`ins-tab-${tab}`).classList.add('active');

    document.getElementById('ins-section-profile').style.display = tab === 'profile' ? 'block' : 'none';
    document.getElementById('ins-section-api').style.display = tab === 'api' ? 'block' : 'none';
    document.getElementById('ins-section-finance').style.display = tab === 'finance' ? 'block' : 'none';
  }

  showAddInsurerModal() {
    this.showToast('Please choose an active insurer from the list to modify connection. Dynamic addition of new carriers is a feature of Module 2.', 'warning');
  }

  runGatewaySandboxTest() {
    const consoleBox = document.getElementById('gateway-test-console');
    const url = document.getElementById('edit-ins-url').value || 'https://api.gateway.qa';

    consoleBox.innerHTML = `[INFO] Initializing connection test to REST endpoint:\n${url}\n[INFO] Sending HTTP POST quote query parameters...`;
    
    setTimeout(() => {
      consoleBox.innerHTML += `\n[INFO] Waiting for gateway sync handshake response...`;
      setTimeout(() => {
        consoleBox.innerHTML += `\n[SUCCESS] Response received (200 OK)\n{\n  "status": "connected",\n  "channel": "VFQ-Broker-GW",\n  "retriesAttempted": 0,\n  "latencyMs": 142\n}`;
        this.showToast('Endpoint connection successful!', 'success');
      }, 600);
    }, 500);
  }

  saveInsurerForm() {
    const id = document.getElementById('edit-ins-id').value;
    const name = document.getElementById('edit-ins-name').value;
    const commission = parseFloat(document.getElementById('edit-ins-commission').value);

    if (!name || isNaN(commission)) {
      this.showToast('Invalid configurations details.', 'error');
      return;
    }

    const ins = this.state.insurers.find(i => i.id === id);
    if (ins) {
      ins.name = name;
      ins.license = document.getElementById('edit-ins-license').value;
      ins.contact = document.getElementById('edit-ins-contact').value;
      ins.sla = parseInt(document.getElementById('edit-ins-sla-ms').value);
      ins.type = document.getElementById('edit-ins-type').value;
      ins.url = document.getElementById('edit-ins-url').value;
      ins.auth = document.getElementById('edit-ins-auth').value;
      ins.timeout = parseInt(document.getElementById('edit-ins-timeout').value);
      ins.retries = parseInt(document.getElementById('edit-ins-retries').value);
      ins.fallback = document.getElementById('edit-ins-fallback').value;
      ins.commission = commission;
      ins.frequency = document.getElementById('edit-ins-frequency').value;

      if (this.state.activeRole === 'Finance Admin' || this.state.activeRole === 'Super Admin') {
        ins.iban = document.getElementById('edit-ins-iban').value;
      }

      this.saveState();
      this.logSystemEvent('Update', 'Insurers', `Insurer: ${name}`, 'N/A', `Updated commission rates to ${commission}%`);
      this.closeInsurerDrawer();
      this.renderInsurers();
      this.showToast(`Configuration changes for ${name} saved successfully!`, 'success');
    }
  }

  closeInsurerDrawer() {
    document.getElementById('insurer-detail-drawer').closest('.drawer-overlay').classList.remove('active');
  }

  promptInsurerSuspension() {
    const id = document.getElementById('edit-ins-id').value;
    const ins = this.state.insurers.find(i => i.id === id);

    if (ins.status === 'Suspended') {
      ins.status = 'Active';
      ins.ping = '150ms';
      this.saveState();
      this.logSystemEvent('Update', 'Insurers', `Insurer: ${ins.name}`, 'Suspended', 'Active');
      this.closeInsurerDrawer();
      this.renderInsurers();
      this.showToast(`${ins.name} is now Active and Live!`, 'success');
      return;
    }

    document.getElementById('suspend-insurer-modal').classList.add('active');
    
    const confirmBtn = document.getElementById('confirm-suspend-btn');
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    newConfirmBtn.addEventListener('click', () => this.confirmInsurerSuspension(id));
  }

  closeSuspendModal() {
    document.getElementById('suspend-insurer-modal').classList.remove('active');
  }

  confirmInsurerSuspension(id) {
    const reason = document.getElementById('suspend-reason').value || 'Regulatory audit request.';
    const ins = this.state.insurers.find(i => i.id === id);
    if (ins) {
      ins.status = 'Suspended';
      ins.ping = 'Down';
      this.saveState();
      this.logSystemEvent('Update', 'Insurers', `Insurer: ${ins.name}`, 'Active', `Suspended. Reason: ${reason}`);
      this.closeSuspendModal();
      this.closeInsurerDrawer();
      this.renderInsurers();
      this.showToast(`Suspended integration with ${ins.name}. All quote routes blocked.`, 'error');
    }
  }

  // ================= SCREEN 4: USERS & ROLES =================
  renderUsersList() {
    const tbody = document.getElementById('users-table-body');
    if (!tbody) return;

    const role = this.state.activeRole;
    const canWrite = this.state.roles[role]['Users'] === 'Deactivate';

    tbody.innerHTML = this.state.users.map(u => `
      <tr>
        <td><input type="checkbox" name="user-select-row" value="${u.id}" ${!canWrite ? 'disabled' : ''}></td>
        <td>
          <div style="font-weight: 700; font-family:'DM Sans', sans-serif;">${u.name}</div>
          <div style="font-size: 11.5px; color: var(--text-muted); margin-top:2px;">${u.email}</div>
        </td>
        <td>${u.dept}</td>
        <td><span class="status-badge" style="background:#F1F5F9; color:var(--text-main); font-weight:600;">${u.role}</span></td>
        <td>
          <span class="status-badge ${u['2fa'] === 'enforce' ? 'live' : 'degraded'}" style="font-size:9.5px;">
            ${u['2fa'] === 'enforce' ? 'MFA SECURE' : 'OPTIONAL'}
          </span>
        </td>
        <td><span class="status-badge ${u.status === 'Active' ? 'live' : 'suspended'}">${u.status}</span></td>
        <td>${u.lastActive}</td>
        <td>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 11.5px;" onclick="app.showEditUserModal(${u.id})">
              ${canWrite ? 'Edit' : 'View'}
            </button>
            ${canWrite && u.status === 'Active' ? `<button class="btn btn-danger" style="padding:6px 12px; font-size:11.5px;" onclick="app.toggleOperatorStatus(${u.id}, 'Inactive')">Deactivate</button>` : ''}
            ${canWrite && u.status === 'Inactive' ? `<button class="btn btn-primary" style="padding:6px 12px; font-size:11.5px;" onclick="app.toggleOperatorStatus(${u.id}, 'Active')">Activate</button>` : ''}
          </div>
        </td>
      </tr>
    `).join('');
  }

  toggleOperatorStatus(id, stat) {
    const u = this.state.users.find(usr => usr.id === id);
    if (u) {
      const old = u.status;
      u.status = stat;
      this.saveState();
      this.logSystemEvent('Update', 'Users', `Operator: ${u.name}`, `Status: ${old}`, `Status: ${stat}`);
      this.showToast(`Operator ${u.name} status updated to ${stat}`, 'success');
      this.renderUsersList();
    }
  }

  bulkDeactivateUsers() {
    const checked = [];
    document.querySelectorAll('input[name="user-select-row"]:checked').forEach(c => checked.push(parseInt(c.value)));

    if (checked.length === 0) {
      this.showToast('No operators selected.', 'warning');
      return;
    }

    checked.forEach(id => {
      const u = this.state.users.find(usr => usr.id === id);
      if (u) u.status = 'Inactive';
    });
    this.saveState();
    this.logSystemEvent('Update', 'Users', 'Bulk Operators Deactivation', 'Active', 'Inactive');
    this.showToast(`Deactivated ${checked.length} operators.`, 'success');
    this.renderUsersList();
  }

  filterUsers() {
    const search = document.getElementById('user-search-input').value.toLowerCase();
    const role = document.getElementById('user-role-filter').value.toLowerCase();
    const rows = document.querySelectorAll('#users-table-body tr');

    rows.forEach(r => {
      const text = r.innerText.toLowerCase();
      const matchSearch = text.includes(search);
      const matchRole = role === '' || text.includes(role);
      r.style.display = (matchSearch && matchRole) ? '' : 'none';
    });
  }

  showEditUserModal(id) {
    const modal = document.getElementById('create-user-modal');
    const title = document.getElementById('user-modal-title');

    if (id) {
      title.innerText = 'Modify Operator Access Details';
      const u = this.state.users.find(usr => usr.id === id);
      document.getElementById('edit-user-id').value = u.id;
      document.getElementById('create-user-name').value = u.name;
      document.getElementById('create-user-email').value = u.email;
      document.getElementById('create-user-role').value = u.role;
      document.getElementById('create-user-dept').value = u.dept;
      document.getElementById('create-user-2fa').value = u['2fa'];
    } else {
      title.innerText = 'Onboard Internal Team Operator';
      document.getElementById('create-user-form').reset();
      document.getElementById('edit-user-id').value = '';
    }

    modal.classList.add('active');

    const role = this.state.activeRole;
    const canWrite = this.state.roles[role]['Users'] === 'Deactivate';
    const fields = document.querySelectorAll('#create-user-form input, #create-user-form select');
    fields.forEach(f => f.disabled = !canWrite);
    const submitBtn = document.getElementById('save-user-form-btn');
    if (submitBtn) submitBtn.style.display = canWrite ? 'inline-flex' : 'none';
  }

  closeCreateUserModal() {
    document.getElementById('create-user-modal').classList.remove('active');
  }

  saveUserForm() {
    const id = document.getElementById('edit-user-id').value;
    const name = document.getElementById('create-user-name').value;
    const email = document.getElementById('create-user-email').value;
    const urole = document.getElementById('create-user-role').value;
    const dept = document.getElementById('create-user-dept').value;
    const mfa = document.getElementById('create-user-2fa').value;

    if (!name || !email) {
      this.showToast('Name and Email are required.', 'error');
      return;
    }

    if (id) {
      const u = this.state.users.find(usr => usr.id === parseInt(id));
      const oldRole = u.role;
      u.name = name;
      u.email = email;
      u.role = urole;
      u.dept = dept;
      u['2fa'] = mfa;
      this.logSystemEvent('Update', 'Users', `Operator: ${name}`, `Role: ${oldRole}`, `Role: ${urole}`);
      this.showToast(`Operator ${name} profile changes saved.`, 'success');
    } else {
      const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        role: urole,
        dept: dept,
        '2fa': mfa,
        status: 'Active',
        lastActive: 'Never synced'
      };
      this.state.users.push(newUser);
      this.logSystemEvent('Create', 'Users', `Operator: ${name}`, 'N/A', `Onboarded with role ${urole}`);
      this.showToast(`Operator ${name} onboarded successfully!`, 'success');
    }

    this.saveState();
    this.closeCreateUserModal();
    this.renderUsersList();
  }

  renderRBACMatrix() {
    const table = document.getElementById('rbac-matrix-table');
    if (!table) return;

    const rolesList = Object.keys(this.state.roles);
    const modulesList = ['Dashboard', 'Products', 'Insurers', 'Users', 'Audit Logs', 'Finance', 'Fraud'];

    let headerHTML = `<tr><th>Systems Module</th>`;
    rolesList.forEach(r => {
      headerHTML += `<th>${r}</th>`;
    });
    headerHTML += `</tr>`;

    let rowsHTML = '';
    modulesList.forEach(m => {
      rowsHTML += `<tr><td>${m}</td>`;
      rolesList.forEach(r => {
        const val = this.state.roles[r][m];
        rowsHTML += `
          <td>
            <select class="form-control" style="font-size:11.5px; padding:6px;" onchange="app.updateRBACMatrixValue('${r}', '${m}', this.value)">
              <option value="No Access" ${val === 'No Access' ? 'selected' : ''}>No Access</option>
              <option value="View" ${val === 'View' ? 'selected' : ''}>Read View</option>
              <option value="Edit" ${val === 'Edit' ? 'selected' : ''}>Edit Config</option>
              <option value="Publish" ${val === 'Publish' ? 'selected' : ''}>Publish Config</option>
              <option value="Suspend" ${val === 'Suspend' ? 'selected' : ''}>Suspend Override</option>
              <option value="Deactivate" ${val === 'Deactivate' ? 'selected' : ''}>Deactivate Admin</option>
              <option value="Export" ${val === 'Export' ? 'selected' : ''}>View & Export</option>
              <option value="Escalate" ${val === 'Escalate' ? 'selected' : ''}>Review Escalate</option>
            </select>
          </td>
        `;
      });
      rowsHTML += `</tr>`;
    });

    table.innerHTML = headerHTML + rowsHTML;

    const isSuperAdmin = this.state.activeRole === 'Super Admin';
    document.querySelectorAll('#rbac-matrix-table select').forEach(sel => sel.disabled = !isSuperAdmin);
    const saveRbacBtn = document.getElementById('save-rbac-matrix-btn');
    if (saveRbacBtn) saveRbacBtn.style.display = isSuperAdmin ? 'inline-flex' : 'none';
  }

  updateRBACMatrixValue(role, moduleName, val) {
    this.state.roles[role][moduleName] = val;
  }

  saveRBACMatrix() {
    this.saveState();
    this.logSystemEvent('Update', 'Users', 'Global RBAC Permission Matrix', 'N/A', 'Re-configured access privileges');
    this.showToast('Global access control privileges updated instantly!', 'success');
    this.applyRBAC();
  }

  // ================= SCREEN 5: AUDIT LOGS =================
  renderAuditLogs() {
    const entityVal = document.getElementById('audit-filter-entity').value.toLowerCase();
    const actionVal = document.getElementById('audit-filter-action').value.toLowerCase();
    const moduleVal = document.getElementById('audit-filter-module').value.toLowerCase();

    const filteredLogs = this.state.auditLogs.filter(log => {
      const matchEntity = log.entity.toLowerCase().includes(entityVal) || log.user.toLowerCase().includes(entityVal);
      const matchAction = actionVal === '' || log.action.toLowerCase() === actionVal;
      const matchModule = moduleVal === '' || log.module.toLowerCase() === moduleVal;

      return matchEntity && matchAction && matchModule;
    });

    const tbody = document.getElementById('audit-table-body');
    if (!tbody) return;

    if (filteredLogs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--text-muted);">No audit trails matching criteria.</td></tr>`;
      return;
    }

    tbody.innerHTML = filteredLogs.map(log => `
      <tr>
        <td style="font-family: monospace; font-size:12px; white-space:nowrap;">${log.timestamp}</td>
        <td><strong>${log.user}</strong></td>
        <td>
          <span class="status-badge" style="background:${log.action==='Create'?'var(--success-light)':log.action==='Update'?'var(--warning-light)':log.action==='Delete'||log.action==='Override'?'var(--danger-light)':'rgba(100,116,139,0.08)'}; color:${log.action==='Create'?'var(--success-green)':log.action==='Update'?'var(--warning-amber)':log.action==='Delete'||log.action==='Override'?'var(--danger-red)':'var(--text-muted)'}; font-weight:700;">
            ${log.action}
          </span>
        </td>
        <td><strong>${log.module}</strong></td>
        <td><code style="background:#F1F5F9; padding:2px 6px; border-radius:4px; font-size:11.5px;">${log.entity}</code></td>
        <td style="color:var(--text-muted); font-size:11.5px;">${log.ip}</td>
        <td>
          <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 11px;" onclick="app.inspectAuditPayload('${log.timestamp}')">Inspect</button>
        </td>
      </tr>
    `).join('');
  }

  inspectAuditPayload(timestamp) {
    const log = this.state.auditLogs.find(l => l.timestamp === timestamp);
    if (log) {
      alert(`VFQ Compliance Audit Detail\n----------------------------\nTimestamp: ${log.timestamp}\nOperator: ${log.user}\nAction: ${log.action} | Module: ${log.module}\nEntity: ${log.entity}\n\n[Previous configuration]:\n${log.prevVal}\n\n[New Configuration]:\n${log.newVal}`);
    }
  }

  resetAuditFilters() {
    document.getElementById('audit-filter-entity').value = '';
    document.getElementById('audit-filter-action').value = '';
    document.getElementById('audit-filter-module').value = '';
    this.renderAuditLogs();
  }

  // ================= SCREEN 6: RECONCILIATION =================
  renderReconTable() {
    const tbody = document.getElementById('recon-table-body');
    if (!tbody) return;

    const role = this.state.activeRole;
    const isFinance = (role === 'Finance Admin' || role === 'Super Admin');

    tbody.innerHTML = this.state.reconciliation.map(r => {
      let badgeClass = 'live';
      if (r.status === 'Pending Settlement') badgeClass = 'degraded';
      else if (r.status === 'Discrepancy') badgeClass = 'down';

      return `
        <tr ${r.status === 'Discrepancy' ? 'style="background-color: rgba(220, 38, 38, 0.01);"' : ''}>
          <td style="font-family: monospace; font-weight: 700;">${r.policyId}</td>
          <td><strong>${r.insurer}</strong></td>
          <td>${r.product}</td>
          <td style="font-weight: 700;">QAR ${r.premium.toLocaleString()}</td>
          <td style="color: var(--success-green); font-weight: 600;">QAR ${r.commission.toFixed(2)}</td>
          <td>${r.date}</td>
          <td><span class="status-badge ${badgeClass}">${r.status}</span></td>
          <td>
            ${r.status !== 'Settled' ? `
              <button class="btn btn-primary" style="padding: 6px 12px; font-size: 11px;" onclick="app.settlePremiumRecon('${r.policyId}')" ${!isFinance ? 'disabled class="btn btn-primary disabled-action"' : ''}>
                Settle Balance
              </button>
            ` : `
              <span style="font-size:11.5px; color:var(--text-muted); font-weight:600;">Cleared ✓</span>
            `}
          </td>
        </tr>
      `;
    }).join('');

    const flags = this.state.reconciliation.filter(r => r.status === 'Discrepancy').length;
    document.getElementById('recon-flags-count').innerText = flags;
  }

  filterReconTable() {
    const ins = document.getElementById('recon-insurer-filter').value.toLowerCase();
    const stat = document.getElementById('recon-status-filter').value.toLowerCase();
    const rows = document.querySelectorAll('#recon-table-body tr');

    rows.forEach(r => {
      const text = r.innerText.toLowerCase();
      const matchIns = ins === '' || text.includes(ins);
      const matchStat = stat === '' || text.includes(stat);
      r.style.display = (matchIns && matchStat) ? '' : 'none';
    });
  }

  settlePremiumRecon(id) {
    const item = this.state.reconciliation.find(r => r.policyId === id);
    if (item) {
      const old = item.status;
      item.status = 'Settled';
      this.saveState();
      this.logSystemEvent('Update', 'Finance', `Policy: ${id}`, `Recon: ${old}`, 'Recon: Settled (Approved matching values)');
      this.showToast(`Settled premium for policy ${id}`, 'success');
      this.renderReconTable();
      this.renderSettlements();
    }
  }

  renderSettlements() {
    const tbody = document.getElementById('settlements-batch-tbody');
    if (!tbody) return;

    const summaryMap = {};
    this.state.reconciliation.forEach(r => {
      if (!summaryMap[r.insurer]) {
        summaryMap[r.insurer] = { premium: 0, commission: 0, count: 0, pending: 0 };
      }
      summaryMap[r.insurer].premium += r.premium;
      summaryMap[r.insurer].commission += r.commission;
      summaryMap[r.insurer].count++;
      if (r.status !== 'Settled') summaryMap[r.insurer].pending++;
    });

    tbody.innerHTML = Object.keys(summaryMap).map(name => {
      const s = summaryMap[name];
      const netPayout = s.premium - s.commission;
      const status = s.pending === 0 ? 'Settled' : 'Action Required';

      return `
        <tr>
          <td><strong>${name}</strong></td>
          <td>May 1 - May 31, 2026</td>
          <td style="font-weight:700;">QAR ${netPayout.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
          <td style="color:var(--success-green); font-weight:600;">QAR ${s.commission.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
          <td><span class="status-badge ${status === 'Settled' ? 'live' : 'degraded'}">${status}</span></td>
        </tr>
      `;
    }).join('');
  }

  simulateFileUpload() {
    const text = document.getElementById('upload-zone-text');
    this.showToast('Reading file headers...', 'accent');
    text.innerText = '⏳ Ingesting Bank Receipt SWIFT PDF...';
    
    setTimeout(() => {
      this.showToast('Ingestion complete! Matching balances...', 'success');
      this.showToast('Reconciliation complete. settlements verified.', 'success');
      this.logSystemEvent('Create', 'Finance', 'Settlement SWIFT Confirmation Upload', 'N/A', 'Uploaded SWIFT_RECEIPT_82743.pdf');
      
      this.state.reconciliation.forEach(r => {
        if (r.insurer.includes('Daman') || r.insurer === 'Daman Health') {
          r.status = 'Settled';
        }
      });

      this.saveState();
      text.innerText = 'Click or Drag Bank Swift Receipt PDF';
      this.renderReconTable();
      this.renderSettlements();
    }, 1600);
  }

  // ================= SCREEN 7: FRAUD RISK =================
  renderFraudQueue() {
    const tbody = document.getElementById('fraud-table-body');
    if (!tbody) return;

    const sorted = [...this.state.fraudQueue].sort((a,b) => b.score - a.score);

    tbody.innerHTML = sorted.map(c => {
      let badgeClass = 'live';
      if (c.status === 'Pending Review') badgeClass = 'degraded';
      else if (c.status === 'Under Review') badgeClass = 'degraded';
      else if (c.status === 'Escalated' || c.status === 'Block Customer') badgeClass = 'down';

      let scoreColor = 'var(--success-green)';
      if (c.score >= 85) scoreColor = 'var(--danger-red)';
      else if (c.score >= 65) scoreColor = 'var(--warning-amber)';

      return `
        <tr>
          <td style="font-family:monospace; font-weight:700;">${c.caseId}</td>
          <td>
            <div style="font-weight: 700; font-family:'DM Sans', sans-serif;">${c.name}</div>
            <div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">QID: ${c.QID}</div>
          </td>
          <td><span style="font-weight:500; color:var(--text-muted);">${c.reason}</span></td>
          <td>
            <span style="font-weight:800; font-size:14px; color:${scoreColor};">${c.score}</span>
            <span style="font-size:10px; color:var(--text-muted);">/100</span>
          </td>
          <td>${c.date}</td>
          <td><span class="status-badge ${badgeClass}">${c.status}</span></td>
          <td>
            <button class="btn btn-secondary" style="padding:6px 12px; font-size:11.5px;" onclick="app.showFraudCaseDetail('${c.caseId}')">
              Review Case
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  filterFraudTable() {
    const val = document.getElementById('fraud-status-filter').value.toLowerCase();
    const rows = document.querySelectorAll('#fraud-table-body tr');
    rows.forEach(r => {
      r.style.display = (val === '' || r.innerText.toLowerCase().includes(val)) ? '' : 'none';
    });
  }

  showFraudCaseDetail(caseId) {
    const c = this.state.fraudQueue.find(i => i.caseId === caseId);
    if (c) {
      this.selectedFraudCase = c;
      document.getElementById('fraud-modal-case-id').innerText = c.caseId;
      document.getElementById('fraud-modal-cust-name').innerText = c.name;
      document.getElementById('fraud-modal-cust-qid').innerText = c.QID;
      document.getElementById('fraud-modal-risk-score').innerText = `${c.score}/100`;
      document.getElementById('fraud-modal-insurer').innerText = c.insurer;
      document.getElementById('fraud-modal-product').innerText = c.product;
      document.getElementById('fraud-modal-premium').innerText = `QAR ${c.premium.toLocaleString()}`;
      
      const triggers = document.getElementById('fraud-modal-triggers');
      triggers.innerHTML = c.reason.split('&').map(t => `<li>${t.trim()}</li>`).join('');

      document.getElementById('fraud-action-comment').value = '';
      document.getElementById('fraud-case-modal').classList.add('active');

      const role = this.state.activeRole;
      const canClear = this.state.roles[role]['Fraud'] === 'Escalate';
      const clearBtn = document.querySelector('#fraud-case-modal .btn-primary');
      const blockBtn = document.querySelector('#fraud-case-modal .btn-danger');
      if (clearBtn) clearBtn.style.display = canClear ? 'inline-flex' : 'none';
      if (blockBtn) blockBtn.style.display = canClear ? 'inline-flex' : 'none';
    }
  }

  closeFraudModal() {
    document.getElementById('fraud-case-modal').classList.remove('active');
    this.selectedFraudCase = null;
  }

  resolveFraudCase(newStatus) {
    if (this.selectedFraudCase) {
      const c = this.state.fraudQueue.find(i => i.caseId === this.selectedFraudCase.caseId);
      const old = c.status;
      c.status = newStatus;
      
      const comments = document.getElementById('fraud-action-comment').value || 'Underwriting action taken.';
      this.saveState();
      this.logSystemEvent('Update', 'Fraud', `Case ID: ${c.caseId}`, `Status: ${old}`, `Resolved to: ${newStatus}. Note: ${comments}`);
      this.closeFraudModal();
      this.renderFraudQueue();
      this.showToast(`Fraud Case ${c.caseId} resolved to ${newStatus}`, 'success');
    }
  }

  renderFraudRules() {
    const container = document.getElementById('fraud-rules-sliders-container');
    if (!container) return;

    container.innerHTML = this.state.fraudRules.map((r, idx) => `
      <div class="form-group" style="padding-bottom:16px; border-bottom:1px solid var(--border-gray); margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <div style="flex:1;">
            <h4 style="font-size:13px; font-weight:700; color:var(--sidebar-navy); font-family:'DM Sans', sans-serif;">${r.name}</h4>
            <span style="font-size:11.5px; color:var(--text-muted);">${r.desc}</span>
          </div>
          <label class="switch" style="margin-left:16px;">
            <input type="checkbox" name="rule-enabled-toggle" value="${idx}" ${r.enabled ? 'checked' : ''} onchange="app.toggleFraudRuleScope(${idx}, this.checked)">
            <span class="slider"></span>
          </label>
        </div>
        <div class="risk-slider-box">
          <input type="range" class="risk-slider-input" min="1" max="100" value="${r.threshold}" oninput="app.updateRuleSliderLabel(${idx}, this.value)">
          <span id="rule-slider-val-${idx}" style="font-weight:700; font-size:12px; width:80px; text-align:right;">${r.threshold} ${r.unit}</span>
        </div>
      </div>
    `).join('');

    this.renderBlacklist();

    const role = this.state.activeRole;
    const canWrite = role === 'Super Admin' || role === 'Compliance Admin';
    document.querySelectorAll('#fraud-rules-sliders-container input').forEach(i => i.disabled = !canWrite);
    const saveRulesBtn = document.getElementById('save-fraud-rules-btn');
    if (saveRulesBtn) saveRulesBtn.style.display = canWrite ? 'inline-flex' : 'none';
  }

  toggleFraudRuleScope(idx, checked) {
    this.state.fraudRules[idx].enabled = checked;
  }

  updateRuleSliderLabel(idx, val) {
    const rule = this.state.fraudRules[idx];
    rule.threshold = parseInt(val);
    document.getElementById(`rule-slider-val-${idx}`).innerText = `${val} ${rule.unit}`;
  }

  saveFraudRules() {
    this.saveState();
    this.logSystemEvent('Update', 'Fraud', 'Risk Rules calibration settings', 'N/A', 'Adjusted anti-fraud thresholds');
    this.showToast('Anti-fraud scoring scorecard settings successfully updated!', 'success');
  }

  renderBlacklist() {
    const container = document.getElementById('blacklist-render');
    if (!container) return;

    if (this.state.blacklist.length === 0) {
      container.innerHTML = `<span style="font-size:12px; color:var(--text-muted);">No entries in blacklist registry.</span>`;
      return;
    }

    container.innerHTML = this.state.blacklist.map((item, idx) => `
      <div style="display:flex; justify-content:space-between; align-items:center; background:#F8FAFC; padding:10px 14px; border-radius:8px; border:1px solid var(--border-gray); margin-bottom:8px; font-size:12.5px;">
        <div>
          <span style="font-weight:700; color:var(--danger-red);">${item.item}</span>
          <span class="status-badge" style="background:#E2E8F0; font-size:9px; padding:2px 6px; margin-left:8px;">${item.type}</span>
        </div>
        <button class="btn btn-secondary" style="padding:4px 8px; font-size:11px; color:var(--danger-red);" onclick="app.removeBlacklistRow(${idx})">Remove</button>
      </div>
    `).join('');
  }

  addToBlacklist() {
    const input = document.getElementById('blacklist-input');
    const val = input.value.trim();
    if (!val) {
      this.showToast('Please type a valid passport / QID number.', 'error');
      return;
    }

    const isPhone = !isNaN(val.replace('+', '').replace(/\s/g, ''));
    const type = isPhone ? 'Phone' : 'QID';

    this.state.blacklist.unshift({
      item: val,
      type: type,
      addedBy: document.getElementById('user-display-name').innerText,
      date: new Date().toISOString().slice(0, 10)
    });

    this.saveState();
    this.logSystemEvent('Create', 'Fraud', `Blacklist: ${val}`, 'N/A', 'Added entity signature to blacklist');
    input.value = '';
    this.renderBlacklist();
    this.showToast(`Signature ${val} successfully block-listed.`, 'success');
  }

  removeBlacklistRow(idx) {
    const item = this.state.blacklist[idx];
    this.state.blacklist.splice(idx, 1);
    this.saveState();
    this.logSystemEvent('Delete', 'Fraud', `Blacklist: ${item.item}`, 'Blocked', 'Approved');
    this.renderBlacklist();
    this.showToast(`Removed signature ${item.item} from block filters.`, 'success');
  }
  showCreateUserModal() {
    this.showEditUserModal(null);
  }
}

// Diagnostics check tool
function runDiagnostics() {
  console.log('Running VFQ Portal Diagnostics...');
  const list = ['dashboard', 'products', 'insurers', 'users', 'audit', 'finance', 'fraud'];
  list.forEach(k => {
    const panel = document.getElementById(`screen-${k}`);
    const trigger = document.querySelector(`[data-screen="${k}"]`);
    console.log(`screen-${k} panels: ${!!panel} | link check: ${!!trigger}`);
  });
  return true;
}

// Run app instantiations
window.addEventListener('DOMContentLoaded', () => {
  window.app = new VFQConsoleApp();
  window.app.init();
});
