import type { Transaction, Budget } from '../types';
import { eachDayOfInterval, format } from 'date-fns';

// ─── Helpers ──────────────────────────────────────────────────────────────────

let _id = 1;
const id = () => `txn_${String(_id++).padStart(4, '0')}`;
const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const rand = (min: number, max: number) =>
  Math.round(Math.random() * (max - min) + min);

// seeded shuffle so data is deterministic on reload
function seededRand(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// ─── Date Range: Jan 1 – Apr 5 2026 ─────────────────────────────────────────

const START = new Date(2026, 0, 1);   // Jan 1
const END   = new Date(2026, 3, 5);   // Apr 5

const allDays = eachDayOfInterval({ start: START, end: END });

// ─── Transaction Templates ────────────────────────────────────────────────────

const FOOD_VENDORS = [
  'Swiggy', 'Zomato', 'Blinkit Grocery', 'D-Mart Weekly', 'Nature Basket',
  'Starbucks', 'Cafe Coffee Day', 'McDonald\'s', 'Subway', 'Haldiram\'s',
  'Local Dhaba', 'Chai Point', 'Domino\'s Pizza', 'Biryani Blues',
];

const TRANSPORT_VENDORS = [
  'Ola Cab', 'Uber Ride', 'Metro Card Recharge', 'Rapido Bike',
  'IndiGo Flight', 'KSRTC Bus Pass', 'Petrol - HP Station', 'Fastag Toll',
];

const ENTERTAINMENT_VENDORS = [
  'BookMyShow - Movie', 'Netflix Subscription', 'Spotify Premium',
  'Amazon Prime', 'Apple TV+', 'Chess.com Premium', 'Steam Game Purchase',
  'IPL Match Tickets', 'Concert Tickets - Insider',
];

const UTILITIES_VENDORS = [
  'BESCOM Electricity', 'BWSSB Water', 'Airtel Broadband',
  'Jio Postpaid', 'Gas Cylinder - HP', 'Society Maintenance',
];

const SHOPPING_VENDORS = [
  'Amazon India', 'Flipkart', 'Myntra', 'Nykaa', 'Ikea', 'Croma Electronics',
  'H&M Online', 'The Man Company', 'Boat Earphones', 'Samsung Store',
];

const HEALTHCARE_VENDORS = [
  'Apollo Pharmacy', 'Practo Consultation', 'Thyrocare Lab Test',
  'PharmEasy Order', 'Gym Membership - Cult.fit', 'Dentist Consultation',
];

const SUBSCRIPTIONS_VENDORS = [
  'Adobe Creative Cloud', 'Notion Pro', 'GitHub Copilot',
  'Figma Professional', 'Linear App',
];

const FREELANCE_CLIENTS = [
  'Client - UI Design (Fintech App)',
  'Client - React Dashboard Project',
  'Client - Mobile App Wireframes',
  'Client - Branding & Design System',
  'Client - Landing Page Build',
];

const INVESTMENT_VENDORS = [
  'Zerodha - SIP Nifty 50',
  'Zerodha - SIP Mid Cap',
  'Coin - ELSS Fund',
  'Kuvera - Flexi Cap',
  'Digital Gold - PhonePe',
  'PPF Deposit',
];

const INSURANCE_VENDORS = [
  'LIC Premium', 'Star Health Insurance', 'Term Plan - HDFC Life',
];

// ─── Transaction Builders ─────────────────────────────────────────────────────

type TxnInput = Omit<Transaction, 'id'>;

const makeTxn = (t: TxnInput): Transaction => ({ id: id(), ...t });

// ─── Seed Monthly Fixed Transactions ─────────────────────────────────────────

const fixedTransactions: Transaction[] = [
  // ── January ──
  makeTxn({ date: '2026-01-01', description: 'Salary - January', category: 'Salary', type: 'income', amount: 88000, isRecurring: true, tags: ['paycheck'] }),
  makeTxn({ date: '2026-01-01', description: 'Rent - January', category: 'Rent', type: 'expense', amount: 28000, isRecurring: true, tags: ['housing'] }),
  makeTxn({ date: '2026-01-05', description: 'BESCOM Electricity', category: 'Utilities', type: 'expense', amount: 1840, isRecurring: true, tags: [] }),
  makeTxn({ date: '2026-01-05', description: 'Airtel Broadband', category: 'Utilities', type: 'expense', amount: 999, isRecurring: true, tags: [] }),
  makeTxn({ date: '2026-01-07', description: 'LIC Premium', category: 'Insurance', type: 'expense', amount: 4200, isRecurring: true, tags: ['protection'] }),
  makeTxn({ date: '2026-01-10', description: 'Zerodha - SIP Nifty 50', category: 'Investments', type: 'expense', amount: 5000, isRecurring: true, tags: ['sip', 'wealth'] }),
  makeTxn({ date: '2026-01-10', description: 'Zerodha - SIP Mid Cap', category: 'Investments', type: 'expense', amount: 3000, isRecurring: true, tags: ['sip', 'wealth'] }),
  makeTxn({ date: '2026-01-15', description: 'Netflix Subscription', category: 'Subscriptions', type: 'expense', amount: 649, isRecurring: true, tags: ['streaming'] }),
  makeTxn({ date: '2026-01-15', description: 'Spotify Premium', category: 'Subscriptions', type: 'expense', amount: 119, isRecurring: true, tags: ['streaming'] }),
  makeTxn({ date: '2026-01-15', description: 'Adobe Creative Cloud', category: 'Subscriptions', type: 'expense', amount: 1675, isRecurring: true, tags: ['software', 'work'] }),
  makeTxn({ date: '2026-01-18', description: 'Client - UI Design (Fintech App)', category: 'Freelance', type: 'income', amount: 35000, isRecurring: false, tags: ['freelance', 'design'] }),
  makeTxn({ date: '2026-01-20', description: 'Star Health Insurance', category: 'Insurance', type: 'expense', amount: 2500, isRecurring: true, tags: ['health'] }),
  makeTxn({ date: '2026-01-25', description: 'Investment Returns - Zerodha', category: 'Investment Returns', type: 'income', amount: 4200, isRecurring: false, tags: ['returns'] }),
  makeTxn({ date: '2026-01-28', description: 'Society Maintenance', category: 'Utilities', type: 'expense', amount: 2200, isRecurring: true, tags: [] }),

  // ── February ──
  makeTxn({ date: '2026-02-01', description: 'Salary - February', category: 'Salary', type: 'income', amount: 88000, isRecurring: true, tags: ['paycheck'] }),
  makeTxn({ date: '2026-02-01', description: 'Rent - February', category: 'Rent', type: 'expense', amount: 28000, isRecurring: true, tags: ['housing'] }),
  makeTxn({ date: '2026-02-05', description: 'BESCOM Electricity', category: 'Utilities', type: 'expense', amount: 2100, isRecurring: true, tags: [] }),
  makeTxn({ date: '2026-02-05', description: 'Airtel Broadband', category: 'Utilities', type: 'expense', amount: 999, isRecurring: true, tags: [] }),
  makeTxn({ date: '2026-02-10', description: 'Zerodha - SIP Nifty 50', category: 'Investments', type: 'expense', amount: 5000, isRecurring: true, tags: ['sip', 'wealth'] }),
  makeTxn({ date: '2026-02-10', description: 'Zerodha - SIP Mid Cap', category: 'Investments', type: 'expense', amount: 3000, isRecurring: true, tags: ['sip', 'wealth'] }),
  makeTxn({ date: '2026-02-12', description: 'Client - React Dashboard Project', category: 'Freelance', type: 'income', amount: 48000, isRecurring: false, tags: ['freelance', 'dev'] }),
  makeTxn({ date: '2026-02-14', description: 'Valentine\'s Dinner - Le Cirque', category: 'Food & Dining', type: 'expense', amount: 4800, isRecurring: false, tags: ['occasion'] }),
  makeTxn({ date: '2026-02-15', description: 'Netflix Subscription', category: 'Subscriptions', type: 'expense', amount: 649, isRecurring: true, tags: ['streaming'] }),
  makeTxn({ date: '2026-02-15', description: 'Spotify Premium', category: 'Subscriptions', type: 'expense', amount: 119, isRecurring: true, tags: ['streaming'] }),
  makeTxn({ date: '2026-02-15', description: 'Adobe Creative Cloud', category: 'Subscriptions', type: 'expense', amount: 1675, isRecurring: true, tags: ['software', 'work'] }),
  makeTxn({ date: '2026-02-20', description: 'IndiGo Flight - Goa Trip', category: 'Transport', type: 'expense', amount: 8400, isRecurring: false, tags: ['travel', 'trip'] }),
  makeTxn({ date: '2026-02-21', description: 'Goa Hotel - 3 Nights', category: 'Entertainment', type: 'expense', amount: 12000, isRecurring: false, tags: ['travel', 'trip'] }),
  makeTxn({ date: '2026-02-22', description: 'Investment Returns - Mutual Funds', category: 'Investment Returns', type: 'income', amount: 3700, isRecurring: false, tags: ['returns'] }),
  makeTxn({ date: '2026-02-28', description: 'Society Maintenance', category: 'Utilities', type: 'expense', amount: 2200, isRecurring: true, tags: [] }),
  makeTxn({ date: '2026-02-28', description: 'Bonus - Q3 Performance', category: 'Bonus', type: 'income', amount: 15000, isRecurring: false, tags: ['bonus', 'paycheck'] }),

  // ── March ──
  makeTxn({ date: '2026-03-01', description: 'Salary - March', category: 'Salary', type: 'income', amount: 88000, isRecurring: true, tags: ['paycheck'] }),
  makeTxn({ date: '2026-03-01', description: 'Rent - March', category: 'Rent', type: 'expense', amount: 28000, isRecurring: true, tags: ['housing'] }),
  makeTxn({ date: '2026-03-05', description: 'BESCOM Electricity', category: 'Utilities', type: 'expense', amount: 1920, isRecurring: true, tags: [] }),
  makeTxn({ date: '2026-03-05', description: 'Airtel Broadband', category: 'Utilities', type: 'expense', amount: 999, isRecurring: true, tags: [] }),
  makeTxn({ date: '2026-03-08', description: 'Figma Professional', category: 'Subscriptions', type: 'expense', amount: 1200, isRecurring: true, tags: ['software', 'work'] }),
  makeTxn({ date: '2026-03-10', description: 'Zerodha - SIP Nifty 50', category: 'Investments', type: 'expense', amount: 5000, isRecurring: true, tags: ['sip', 'wealth'] }),
  makeTxn({ date: '2026-03-10', description: 'PPF Deposit', category: 'Investments', type: 'expense', amount: 10000, isRecurring: false, tags: ['ppf', 'tax-saving'] }),
  makeTxn({ date: '2026-03-15', description: 'Netflix Subscription', category: 'Subscriptions', type: 'expense', amount: 649, isRecurring: true, tags: ['streaming'] }),
  makeTxn({ date: '2026-03-15', description: 'Spotify Premium', category: 'Subscriptions', type: 'expense', amount: 119, isRecurring: true, tags: ['streaming'] }),
  makeTxn({ date: '2026-03-15', description: 'Adobe Creative Cloud', category: 'Subscriptions', type: 'expense', amount: 1675, isRecurring: true, tags: ['software', 'work'] }),
  makeTxn({ date: '2026-03-18', description: 'Client - Mobile App Wireframes', category: 'Freelance', type: 'income', amount: 22000, isRecurring: false, tags: ['freelance', 'design'] }),
  makeTxn({ date: '2026-03-22', description: 'Investment Returns - Digital Gold', category: 'Investment Returns', type: 'income', amount: 1800, isRecurring: false, tags: ['returns', 'gold'] }),
  makeTxn({ date: '2026-03-25', description: 'Thyrocare Lab Test', category: 'Healthcare', type: 'expense', amount: 2200, isRecurring: false, tags: ['health', 'checkup'] }),
  makeTxn({ date: '2026-03-28', description: 'Society Maintenance', category: 'Utilities', type: 'expense', amount: 2200, isRecurring: true, tags: [] }),
  makeTxn({ date: '2026-03-31', description: 'Croma Electronics - Monitor', category: 'Shopping', type: 'expense', amount: 18500, isRecurring: false, tags: ['electronics', 'work'] }),

  // ── April ──
  makeTxn({ date: '2026-04-01', description: 'Salary - April', category: 'Salary', type: 'income', amount: 90000, isRecurring: true, tags: ['paycheck', 'increment'] }),
  makeTxn({ date: '2026-04-01', description: 'Rent - April', category: 'Rent', type: 'expense', amount: 28000, isRecurring: true, tags: ['housing'] }),
  makeTxn({ date: '2026-04-03', description: 'Client - Branding & Design System', category: 'Freelance', type: 'income', amount: 38000, isRecurring: false, tags: ['freelance', 'branding'] }),
  makeTxn({ date: '2026-04-05', description: 'BESCOM Electricity', category: 'Utilities', type: 'expense', amount: 2050, isRecurring: true, tags: [] }),
];

// ─── Daily Variable Transactions ──────────────────────────────────────────────
// Every day in the range gets 1–3 variable transactions

const dailyTransactions: Transaction[] = [];

const fixedDates = new Set(fixedTransactions.map((t) => t.date));

allDays.forEach((day, idx) => {
  const dateStr = format(day, 'yyyy-MM-dd');
  const seed = idx * 13 + 7;

  // 1–3 transactions per day based on seeded randomness
  const count = seededRand(seed) > 0.5 ? 2 : seededRand(seed + 1) > 0.3 ? 3 : 1;

  for (let i = 0; i < count; i++) {
    const s = seed + i * 17;

    // Weighted category selection — more likely to be food/transport day-to-day
    const roll = seededRand(s);

    if (roll < 0.32) {
      // Food & Dining
      dailyTransactions.push(makeTxn({
        date: dateStr,
        description: FOOD_VENDORS[Math.floor(seededRand(s + 1) * FOOD_VENDORS.length)],
        category: 'Food & Dining',
        type: 'expense',
        amount: Math.round(seededRand(s + 2) * 1200 + 150),
        isRecurring: false,
        tags: ['food'],
      }));
    } else if (roll < 0.50) {
      // Transport
      dailyTransactions.push(makeTxn({
        date: dateStr,
        description: TRANSPORT_VENDORS[Math.floor(seededRand(s + 3) * TRANSPORT_VENDORS.length)],
        category: 'Transport',
        type: 'expense',
        amount: Math.round(seededRand(s + 4) * 600 + 80),
        isRecurring: false,
        tags: ['commute'],
      }));
    } else if (roll < 0.62) {
      // Shopping
      dailyTransactions.push(makeTxn({
        date: dateStr,
        description: SHOPPING_VENDORS[Math.floor(seededRand(s + 5) * SHOPPING_VENDORS.length)],
        category: 'Shopping',
        type: 'expense',
        amount: Math.round(seededRand(s + 6) * 4000 + 300),
        isRecurring: false,
        tags: [],
      }));
    } else if (roll < 0.72) {
      // Entertainment
      dailyTransactions.push(makeTxn({
        date: dateStr,
        description: ENTERTAINMENT_VENDORS[Math.floor(seededRand(s + 7) * ENTERTAINMENT_VENDORS.length)],
        category: 'Entertainment',
        type: 'expense',
        amount: Math.round(seededRand(s + 8) * 1500 + 100),
        isRecurring: false,
        tags: ['leisure'],
      }));
    } else if (roll < 0.79) {
      // Personal Care
      dailyTransactions.push(makeTxn({
        date: dateStr,
        description: pick(['Salon Visit', 'Man Matters Order', 'Decathlon - Gym Gear', 'Cult.fit Class']),
        category: 'Personal Care',
        type: 'expense',
        amount: Math.round(seededRand(s + 9) * 1200 + 200),
        isRecurring: false,
        tags: [],
      }));
    } else if (roll < 0.84) {
      // Healthcare (occasional)
      dailyTransactions.push(makeTxn({
        date: dateStr,
        description: HEALTHCARE_VENDORS[Math.floor(seededRand(s + 10) * HEALTHCARE_VENDORS.length)],
        category: 'Healthcare',
        type: 'expense',
        amount: Math.round(seededRand(s + 11) * 1500 + 200),
        isRecurring: false,
        tags: ['health'],
      }));
    } else if (roll < 0.88) {
      // Education
      dailyTransactions.push(makeTxn({
        date: dateStr,
        description: pick(['Udemy Course Purchase', 'Coursera Monthly', 'Book Purchase - Amazon', 'Scaler Subscription']),
        category: 'Education',
        type: 'expense',
        amount: Math.round(seededRand(s + 12) * 2000 + 199),
        isRecurring: false,
        tags: ['learning'],
      }));
    } else {
      // Miscellaneous
      dailyTransactions.push(makeTxn({
        date: dateStr,
        description: pick(['ATM Withdrawal', 'Bank Charges', 'Gift - Friend Birthday', 'Online Donation', 'Parking Fee', 'Newspaper Subscription']),
        category: 'Miscellaneous',
        type: 'expense',
        amount: Math.round(seededRand(s + 13) * 800 + 50),
        isRecurring: false,
        tags: [],
      }));
    }
  }
});

// ─── Combine & Sort ───────────────────────────────────────────────────────────

export const MOCK_TRANSACTIONS: Transaction[] = [
  ...fixedTransactions,
  ...dailyTransactions,
].sort((a, b) => b.date.localeCompare(a.date));  // newest first

// ─── Default Budgets ──────────────────────────────────────────────────────────

export const DEFAULT_BUDGETS: Budget[] = [
  { category: 'Food & Dining',  limit: 15000 },
  { category: 'Transport',      limit: 6000  },
  { category: 'Entertainment',  limit: 5000  },
  { category: 'Shopping',       limit: 10000 },
  { category: 'Healthcare',     limit: 4000  },
  { category: 'Utilities',      limit: 8000  },
  { category: 'Subscriptions',  limit: 3000  },
  { category: 'Education',      limit: 4000  },
  { category: 'Personal Care',  limit: 3000  },
  { category: 'Investments',    limit: 15000 },
  { category: 'Rent',           limit: 30000 },
  { category: 'Insurance',      limit: 7000  },
  { category: 'Miscellaneous',  limit: 3000  },
];
