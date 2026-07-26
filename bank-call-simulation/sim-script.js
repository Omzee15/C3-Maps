// Shared conversation script for the call simulation.
// Each step is spoken on the phone page; steps with `fill` also
// broadcast a form-fill event that the desktop page applies live.
const SIM_CHANNEL = 'novabank-call-sim';

const SIM_SCRIPT = [
  {
    speaker: 'agent',
    text: "Thank you for calling NovaBank. This is Aria, your virtual banking assistant. How can I help you today?",
  },
  {
    speaker: 'user',
    text: "Hi! I'd like to open a new savings account.",
  },
  {
    speaker: 'agent',
    text: "Happy to help with that! I've just sent a secure application link to your registered device. You can watch me fill the form live as we talk — no typing needed on your end.",
    event: { type: 'status', value: 'agent-connected' },
  },
  {
    speaker: 'agent',
    text: "Let's begin. May I have your full name, please?",
    focus: 'fullName',
  },
  {
    speaker: 'user',
    text: "Sure, it's Yash Doifode.",
    fill: { field: 'fullName', value: 'Yash Doifode' },
  },
  {
    speaker: 'agent',
    text: "Got it, Yash. And your date of birth?",
    focus: 'dob',
  },
  {
    speaker: 'user',
    text: "14th of March, 1998.",
    fill: { field: 'dob', value: '1998-03-14' },
  },
  {
    speaker: 'agent',
    text: "Perfect. What's the best mobile number to reach you on?",
    focus: 'mobile',
  },
  {
    speaker: 'user',
    text: "It's nine eight seven six five, four three two one zero.",
    fill: { field: 'mobile', value: '+91 98765 43210' },
  },
  {
    speaker: 'agent',
    text: "And an email address for account statements?",
    focus: 'email',
  },
  {
    speaker: 'user',
    text: "yash.doifode at gmail dot com.",
    fill: { field: 'email', value: 'yash.doifode@gmail.com' },
  },
  {
    speaker: 'agent',
    text: "Thanks. Could you tell me your current residential address?",
    focus: 'address',
  },
  {
    speaker: 'user',
    text: "Flat 402, Sunrise Residency, MG Road, Pune, Maharashtra — 411001.",
    fill: { field: 'address', value: 'Flat 402, Sunrise Residency, MG Road, Pune, Maharashtra – 411001' },
  },
  {
    speaker: 'agent',
    text: "For KYC verification, please share your PAN number.",
    focus: 'pan',
  },
  {
    speaker: 'user',
    text: "It's A-B-C-D-E-1-2-3-4-F.",
    fill: { field: 'pan', value: 'ABCDE1234F' },
  },
  {
    speaker: 'agent',
    text: "Verified ✓ — your PAN matched instantly. Which account type would you like: Regular Savings or Premium Savings?",
    focus: 'accountType',
  },
  {
    speaker: 'user',
    text: "Regular savings is fine for now.",
    fill: { field: 'accountType', value: 'regular-savings' },
  },
  {
    speaker: 'agent',
    text: "Great choice. How much would you like to make as your initial deposit? The minimum is two thousand rupees.",
    focus: 'deposit',
  },
  {
    speaker: 'user',
    text: "Let's start with ten thousand rupees.",
    fill: { field: 'deposit', value: '₹ 10,000' },
  },
  {
    speaker: 'agent',
    text: "Would you like a complimentary debit card with this account?",
    focus: 'debitCard',
  },
  {
    speaker: 'user',
    text: "Yes, please.",
    fill: { field: 'debitCard', value: true },
  },
  {
    speaker: 'agent',
    text: "Lastly, would you like to add a nominee to the account?",
    focus: 'nominee',
  },
  {
    speaker: 'user',
    text: "Yes — Ramesh Doifode, my father.",
    fill: { field: 'nominee', value: 'Ramesh Doifode (Father)' },
  },
  {
    speaker: 'agent',
    text: "Wonderful, that's everything I need. The form on your screen is now complete — please take a moment to review the details.",
    event: { type: 'review' },
  },
  {
    speaker: 'user',
    text: "Everything looks correct. Go ahead and submit it.",
  },
  {
    speaker: 'agent',
    text: "Submitting your application now… and done! 🎉 Your reference number is NB-2026-48291. You'll receive a confirmation SMS and email shortly. Is there anything else I can help you with?",
    event: { type: 'submit', ref: 'NB-2026-48291' },
  },
  {
    speaker: 'user',
    text: "No, that's all. That was incredibly easy — thank you!",
  },
  {
    speaker: 'agent',
    text: "My pleasure, Yash. Welcome to NovaBank! Have a great day. 👋",
    event: { type: 'call-ended' },
  },
];
