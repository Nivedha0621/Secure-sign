// Data layer for Secure-Sign
// All data is stored in localStorage. Replace with Supabase/PostgreSQL calls later.

const STORAGE_KEYS = {
  AGREEMENTS: 'securesign_agreements',
  PAYMENTS: 'securesign_payments',
  AUDIT_LOGS: 'securesign_audit_logs',
  USER: 'securesign_user',
};

// ─── Default seed data ──────────────────────────────────────────────────────
const SEED_AGREEMENTS = [
  {
    id: 'SS-2026-000184',
    retailerName: 'Kumar Stores',
    customerName: 'Ravi Kumar',
    customerMobile: '9876543210',
    amount: 20000,
    purpose: 'Grocery purchase',
    dueDate: '2026-08-30',
    interest: 0,
    language: 'ta',
    identityVerified: true,
    signed: true,
    stamped: true,
    status: 'secured',
    createdAt: '2026-08-09',
    signatureId: 'SIG-SS-184',
    stampRef: 'EST-2026-184',
    hash: 'a8f72c91b3e4d5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f691be',
  },
  {
    id: 'SS-2026-000175',
    retailerName: 'Kumar Stores',
    customerName: 'Meena Devi',
    customerMobile: '9123456780',
    amount: 8500,
    purpose: 'Medicine purchase',
    dueDate: '2026-08-20',
    interest: 0,
    language: 'en',
    identityVerified: true,
    signed: true,
    stamped: false,
    status: 'signed',
    createdAt: '2026-07-25',
    signatureId: 'SIG-SS-175',
    stampRef: null,
    hash: 'b9e83d02c4f5e6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4i5j6k7l8m',
  },
  {
    id: 'SS-2026-000161',
    retailerName: 'Kumar Stores',
    customerName: 'Suresh Babu',
    customerMobile: '9988776655',
    amount: 5000,
    purpose: 'School supplies',
    dueDate: '2026-09-15',
    interest: 0,
    language: 'ta',
    identityVerified: false,
    signed: false,
    stamped: false,
    status: 'pending',
    createdAt: '2026-08-05',
    signatureId: null,
    stampRef: null,
    hash: null,
  },
  {
    id: 'SS-2026-000142',
    retailerName: 'Kumar Stores',
    customerName: 'Lakshmi S',
    customerMobile: '9012345678',
    amount: 12000,
    purpose: 'Home essentials',
    dueDate: '2026-07-31',
    interest: 0,
    language: 'en',
    identityVerified: true,
    signed: true,
    stamped: true,
    status: 'completed',
    createdAt: '2026-06-15',
    signatureId: 'SIG-SS-142',
    stampRef: 'EST-2026-142',
    hash: 'c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
  },
];

const SEED_PAYMENTS = [
  { id: 'PAY-001', agreementId: 'SS-2026-000184', amount: 5000, date: '2026-08-15', note: 'Partial payment' },
  { id: 'PAY-002', agreementId: 'SS-2026-000184', amount: 5000, date: '2026-08-20', note: 'Partial payment' },
  { id: 'PAY-003', agreementId: 'SS-2026-000142', amount: 12000, date: '2026-07-28', note: 'Full payment' },
];

const SEED_AUDIT_LOGS = {
  'SS-2026-000184': [
    { event: 'Agreement Created', date: '2026-08-09', time: '09:15 AM' },
    { event: 'Customer Verified', date: '2026-08-09', time: '09:18 AM' },
    { event: 'Agreement Signed', date: '2026-08-09', time: '09:22 AM' },
    { event: 'eStamp Generated', date: '2026-08-09', time: '09:25 AM' },
    { event: 'Document Secured', date: '2026-08-09', time: '09:26 AM' },
  ],
  'SS-2026-000175': [
    { event: 'Agreement Created', date: '2026-07-25', time: '02:10 PM' },
    { event: 'Customer Verified', date: '2026-07-25', time: '02:14 PM' },
    { event: 'Agreement Signed', date: '2026-07-25', time: '02:18 PM' },
  ],
};

// ─── Initialise storage ────────────────────────────────────────────────────
export function initStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.AGREEMENTS)) {
    localStorage.setItem(STORAGE_KEYS.AGREEMENTS, JSON.stringify(SEED_AGREEMENTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.PAYMENTS)) {
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(SEED_PAYMENTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS)) {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(SEED_AUDIT_LOGS));
  }
}

// ─── Agreements ────────────────────────────────────────────────────────────
export function getAgreements() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.AGREEMENTS) || '[]');
}

export function getAgreementById(id) {
  return getAgreements().find(a => a.id === id) || null;
}

export function saveAgreement(agreement) {
  const agreements = getAgreements();
  const idx = agreements.findIndex(a => a.id === agreement.id);
  if (idx >= 0) {
    agreements[idx] = agreement;
  } else {
    agreements.unshift(agreement);
  }
  localStorage.setItem(STORAGE_KEYS.AGREEMENTS, JSON.stringify(agreements));
}

export function generateAgreementId() {
  const agreements = getAgreements();
  const nums = agreements.map(a => parseInt(a.id.split('-')[2]) || 0);
  const next = nums.length ? Math.max(...nums) + 1 : 200;
  return `SS-2026-${String(next).padStart(6, '0')}`;
}

// ─── Payments ─────────────────────────────────────────────────────────────
export function getPaymentsByAgreement(agreementId) {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');
  return all.filter(p => p.agreementId === agreementId);
}

export function savePayment(payment) {
  const payments = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');
  payments.push(payment);
  localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
}

// ─── Audit Logs ───────────────────────────────────────────────────────────
export function getAuditLog(agreementId) {
  const logs = JSON.parse(localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS) || '{}');
  return logs[agreementId] || [];
}

export function appendAuditLog(agreementId, event) {
  const logs = JSON.parse(localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS) || '{}');
  if (!logs[agreementId]) logs[agreementId] = [];
  const now = new Date();
  logs[agreementId].push({
    event,
    date: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
  });
  localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(logs));
}

// ─── Stats ────────────────────────────────────────────────────────────────
export function getDashboardStats() {
  const agreements = getAgreements();
  const payments = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');

  const totalCredit = agreements.reduce((s, a) => s + a.amount, 0);
  const activeCredits = agreements.filter(a => a.status !== 'completed').length;

  const today = new Date();
  const dueSoon = agreements
    .filter(a => {
      const due = new Date(a.dueDate);
      const diff = (due - today) / (1000 * 60 * 60 * 24);
      return diff >= 0 && diff <= 7 && a.status !== 'completed';
    })
    .reduce((s, a) => {
      const paid = payments.filter(p => p.agreementId === a.id).reduce((ps, p) => ps + p.amount, 0);
      return s + (a.amount - paid);
    }, 0);

  return { totalCredit, activeCredits, dueSoon };
}
