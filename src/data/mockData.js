// ===== Mock Transaction Data =====
// Simulates 3 months of banking activity with embedded abuse patterns

const categories = ['Groceries', 'Rent', 'Utilities', 'Transfer', 'ATM Withdrawal', 'Online Shopping', 'Medical', 'Education', 'Entertainment', 'Salary', 'Savings Deposit', 'Insurance'];

const suspiciousRecipients = ['Rajesh Kumar', 'R. Kumar', 'Raj K.'];

function generateTransactions() {
  const transactions = [];
  const startDate = new Date('2026-01-01');
  let id = 1;

  for (let day = 0; day < 80; day++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + day);
    const dateStr = date.toISOString().split('T')[0];
    const month = date.getMonth();

    // Normal salary on 1st
    if (date.getDate() === 1) {
      transactions.push({
        id: id++,
        date: dateStr,
        description: 'Salary Credit - ABC Corp',
        amount: 45000,
        type: 'credit',
        category: 'Salary',
        flagged: false,
        riskLevel: 'none',
        account: 'Savings'
      });
    }

    // Normal daily transactions
    if (Math.random() > 0.4) {
      const normalCategories = ['Groceries', 'Utilities', 'Online Shopping', 'Medical', 'Entertainment'];
      const cat = normalCategories[Math.floor(Math.random() * normalCategories.length)];
      const amount = Math.floor(Math.random() * 2000) + 100;
      transactions.push({
        id: id++,
        date: dateStr,
        description: `${cat} - ${['SuperMart', 'City Store', 'MedPlus', 'BookWorld', 'FreshMart'][Math.floor(Math.random() * 5)]}`,
        amount,
        type: 'debit',
        category: cat,
        flagged: false,
        riskLevel: 'none',
        account: 'Savings'
      });
    }

    // === ABUSE PATTERNS ===

    // Pattern 1: Repeated transfers to same person (controlling partner)
    if (day % 3 === 0 && day > 15) {
      const recipient = suspiciousRecipients[Math.floor(Math.random() * suspiciousRecipients.length)];
      const amount = Math.floor(Math.random() * 8000) + 5000;
      transactions.push({
        id: id++,
        date: dateStr,
        description: `Transfer to ${recipient}`,
        amount,
        type: 'debit',
        category: 'Transfer',
        flagged: true,
        riskLevel: day > 40 ? 'critical' : 'warning',
        flagReason: 'Repeated transfers to same recipient',
        recipient,
        account: 'Savings'
      });
    }

    // Pattern 2: Unusual large ATM withdrawals (forced)
    if (day > 30 && day % 7 === 0) {
      transactions.push({
        id: id++,
        date: dateStr,
        description: 'ATM Withdrawal - Branch #42',
        amount: Math.floor(Math.random() * 15000) + 10000,
        type: 'debit',
        category: 'ATM Withdrawal',
        flagged: true,
        riskLevel: 'warning',
        flagReason: 'Unusually large ATM withdrawal',
        account: 'Savings'
      });
    }

    // Pattern 3: Sudden savings drain (month 3)
    if (month === 2 && day > 60 && date.getDate() % 2 === 0) {
      transactions.push({
        id: id++,
        date: dateStr,
        description: 'Savings Account Withdrawal',
        amount: Math.floor(Math.random() * 20000) + 15000,
        type: 'debit',
        category: 'Transfer',
        flagged: true,
        riskLevel: 'critical',
        flagReason: 'Rapid savings depletion detected',
        account: 'Savings'
      });
    }

    // Pattern 4: Late night unauthorized access
    if (day > 20 && day % 10 === 0) {
      transactions.push({
        id: id++,
        date: dateStr,
        description: 'Online Transfer - Unauthorized Device',
        amount: Math.floor(Math.random() * 12000) + 3000,
        type: 'debit',
        category: 'Transfer',
        flagged: true,
        riskLevel: 'critical',
        flagReason: 'Transaction from unrecognized device at unusual hours',
        account: 'Savings',
        metadata: { time: '02:34 AM', device: 'Unknown Android Device' }
      });
    }
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const transactions = generateTransactions();

// ===== Alerts =====
export const alerts = [
  {
    id: 1,
    type: 'critical',
    title: 'Rapid Savings Depletion',
    description: 'Your savings account has decreased by 68% in the last 30 days. This is significantly above normal spending patterns.',
    date: '2026-03-18',
    read: false,
    category: 'Account Draining',
    recommendation: 'Consider enabling Emergency Financial Lock to protect remaining funds.'
  },
  {
    id: 2,
    type: 'critical',
    title: 'Repeated Transfers to Same Recipient',
    description: 'Over ₹1,20,000 has been transferred to "Rajesh Kumar" in the last 60 days across 18 transactions. This pattern suggests possible financial control.',
    date: '2026-03-17',
    read: false,
    category: 'Financial Control',
    recommendation: 'Review if these transfers were made voluntarily. Contact support if you need help.'
  },
  {
    id: 3,
    type: 'critical',
    title: 'Unauthorized Device Access',
    description: 'A transaction of ₹8,500 was initiated from an unrecognized device at 2:34 AM. This was not from your registered devices.',
    date: '2026-03-15',
    read: false,
    category: 'Unauthorized Access',
    recommendation: 'Change your banking passwords immediately and enable two-factor authentication.'
  },
  {
    id: 4,
    type: 'warning',
    title: 'Unusual ATM Withdrawal Pattern',
    description: 'Large ATM withdrawals (₹10,000+) have increased by 300% compared to your historical average.',
    date: '2026-03-14',
    read: true,
    category: 'Unusual Withdrawals',
    recommendation: 'If these withdrawals are forced, please reach out to a trusted helpline.'
  },
  {
    id: 5,
    type: 'warning',
    title: 'Spending Pattern Anomaly',
    description: 'Your monthly spending has increased by 45% while your discretionary spending (personal items) has dropped to near zero.',
    date: '2026-03-10',
    read: true,
    category: 'Spending Control',
    recommendation: 'This may indicate someone is controlling your spending decisions.'
  },
  {
    id: 6,
    type: 'info',
    title: 'New Payee Added',
    description: 'A new beneficiary "R. Kumar" was added to your account from a new IP address.',
    date: '2026-03-08',
    read: true,
    category: 'Account Changes',
    recommendation: 'Verify if you authorized this addition.'
  },
  {
    id: 7,
    type: 'warning',
    title: 'Salary Redirection Attempt',
    description: 'An attempt was made to change the salary credit account to a different number. The change was blocked.',
    date: '2026-03-05',
    read: true,
    category: 'Financial Control',
    recommendation: 'Ensure your salary account details remain under your control.'
  }
];

// ===== Risk Score Calculation =====
export function calculateRiskScore(txns) {
  let score = 0;
  const flagged = txns.filter(t => t.flagged);
  const critical = flagged.filter(t => t.riskLevel === 'critical').length;
  const warnings = flagged.filter(t => t.riskLevel === 'warning').length;

  score += critical * 12;
  score += warnings * 5;

  // Repeated transfers to same person
  const recipientCounts = {};
  txns.forEach(t => {
    if (t.recipient) {
      const key = t.recipient.toLowerCase().replace(/[^a-z]/g, '');
      recipientCounts[key] = (recipientCounts[key] || 0) + 1;
    }
  });
  const maxRepeats = Math.max(0, ...Object.values(recipientCounts));
  if (maxRepeats > 5) score += 15;
  if (maxRepeats > 10) score += 10;

  // Savings depletion
  const savingsWithdrawals = txns.filter(t => t.flagReason?.includes('savings'));
  if (savingsWithdrawals.length > 3) score += 15;

  return Math.min(100, Math.max(0, score));
}

// ===== Spending by Category =====
export function getSpendingByCategory(txns) {
  const spending = {};
  txns.filter(t => t.type === 'debit').forEach(t => {
    spending[t.category] = (spending[t.category] || 0) + t.amount;
  });
  return Object.entries(spending).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

// ===== Monthly Trend =====
export function getMonthlyTrend(txns) {
  const months = {};
  txns.forEach(t => {
    const month = t.date.substring(0, 7);
    if (!months[month]) months[month] = { month, income: 0, expenses: 0, flagged: 0 };
    if (t.type === 'credit') months[month].income += t.amount;
    if (t.type === 'debit') months[month].expenses += t.amount;
    if (t.flagged) months[month].flagged += t.amount;
  });
  return Object.values(months).sort((a, b) => a.month.localeCompare(b.month));
}

// ===== Weekly Spending =====
export function getWeeklySpending(txns) {
  const weeks = {};
  txns.filter(t => t.type === 'debit').forEach(t => {
    const d = new Date(t.date);
    const week = Math.ceil(d.getDate() / 7);
    const key = `${t.date.substring(0, 7)}-W${week}`;
    if (!weeks[key]) weeks[key] = { week: key, normal: 0, flagged: 0 };
    if (t.flagged) weeks[key].flagged += t.amount;
    else weeks[key].normal += t.amount;
  });
  return Object.values(weeks).sort((a, b) => a.week.localeCompare(b.week)).slice(-12);
}

// ===== Risk Score Breakdown =====
export function getRiskBreakdown(txns) {
  const flagged = txns.filter(t => t.flagged);
  const reasons = {};
  flagged.forEach(t => {
    const reason = t.flagReason || 'Unknown';
    if (!reasons[reason]) reasons[reason] = { reason, count: 0, totalAmount: 0 };
    reasons[reason].count++;
    reasons[reason].totalAmount += t.amount;
  });
  return Object.values(reasons).sort((a, b) => b.count - a.count);
}

// ===== Support Resources =====
export const supportResources = [
  {
    id: 1,
    name: 'Women Helpline (India)',
    phone: '181',
    description: '24/7 helpline for women in distress. Free, confidential support.',
    category: 'Helpline',
    region: 'India',
    language: ['Hindi', 'English'],
    website: 'https://www.ncw.nic.in'
  },
  {
    id: 2,
    name: 'National Commission for Women',
    phone: '7827-170-170',
    description: 'Official body handling complaints of women rights violations.',
    category: 'Legal Support',
    region: 'India',
    language: ['Hindi', 'English'],
    website: 'https://www.ncw.nic.in'
  },
  {
    id: 3,
    name: 'Domestic Violence Helpline',
    phone: '1091',
    description: 'Police helpline for domestic violence and abuse cases.',
    category: 'Helpline',
    region: 'India',
    language: ['Hindi', 'English', 'Regional'],
    website: null
  },
  {
    id: 4,
    name: 'Legal Services Authority',
    phone: '1516',
    description: 'Free legal aid for women facing abuse or financial control.',
    category: 'Legal Support',
    region: 'India',
    language: ['Hindi', 'English'],
    website: 'https://nalsa.gov.in'
  },
  {
    id: 5,
    name: 'Sakhi - One Stop Centre',
    phone: '181',
    description: 'Integrated support for women affected by violence — medical, legal, police, psycho-social assistance.',
    category: 'NGO',
    region: 'India',
    language: ['Hindi', 'English', 'Regional'],
    website: 'https://www.wcd.nic.in'
  },
  {
    id: 6,
    name: 'Jagori Women\'s Resource Centre',
    phone: '011-26692700',
    description: 'Feminist NGO providing counselling, legal aid, and shelter information.',
    category: 'NGO',
    region: 'Delhi',
    language: ['Hindi', 'English'],
    website: 'https://www.jagori.org'
  },
  {
    id: 7,
    name: 'Majlis Legal Centre',
    phone: '022-26661252',
    description: 'Legal support for women facing domestic violence and financial abuse.',
    category: 'Legal Support',
    region: 'Mumbai',
    language: ['Hindi', 'English', 'Marathi'],
    website: 'https://www.majlislaw.com'
  },
  {
    id: 8,
    name: 'Swayam Shelter',
    phone: '033-24862307',
    description: 'Crisis shelter and support for women and children fleeing abuse.',
    category: 'Shelter',
    region: 'Kolkata',
    language: ['Bengali', 'Hindi', 'English'],
    website: null
  },
  {
    id: 9,
    name: 'Financial Literacy Foundation',
    phone: '1800-111-0011',
    description: 'Free financial literacy education and banking assistance for women.',
    category: 'Financial Aid',
    region: 'India',
    language: ['Hindi', 'English'],
    website: null
  },
  {
    id: 10,
    name: 'Cyber Crime Helpline',
    phone: '1930',
    description: 'Report online financial fraud, unauthorized account access, and cyber harassment.',
    category: 'Helpline',
    region: 'India',
    language: ['Hindi', 'English'],
    website: 'https://cybercrime.gov.in'
  }
];

// ===== Evidence Vault Data =====
export const evidenceItems = [
  {
    id: 1,
    title: 'Recurring Forced Transfers - Jan to Mar 2026',
    description: '18 suspicious transfers totaling ₹1,20,000+ to a single recipient identified as controlling partner.',
    date: '2026-03-18',
    type: 'Transaction Pattern',
    transactionCount: 18,
    totalAmount: 124500,
    status: 'stored',
    hash: 'SHA256:a7f3d2e1b8c4...9f2a'
  },
  {
    id: 2,
    title: 'Unauthorized Device Access Log',
    description: 'Multiple transactions initiated from an unregistered device during late night hours.',
    date: '2026-03-15',
    type: 'Access Log',
    transactionCount: 5,
    totalAmount: 38500,
    status: 'stored',
    hash: 'SHA256:c4d5e6f7a8b9...1c3d'
  },
  {
    id: 3,
    title: 'Savings Account Draining - March 2026',
    description: 'Systematic withdrawal of savings over 10 days, reducing balance by 68%.',
    date: '2026-03-12',
    type: 'Account Activity',
    transactionCount: 8,
    totalAmount: 156000,
    status: 'stored',
    hash: 'SHA256:e8f9a0b1c2d3...5e6f'
  },
  {
    id: 4,
    title: 'ATM Withdrawal Anomaly Report',
    description: 'Large cash withdrawals at unusual hours, pattern suggests forced access.',
    date: '2026-03-10',
    type: 'Transaction Pattern',
    transactionCount: 6,
    totalAmount: 72000,
    status: 'stored',
    hash: 'SHA256:f0a1b2c3d4e5...7f8a'
  }
];
