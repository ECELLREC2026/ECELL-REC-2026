/**
 * Reference notes from "Funding Essentials for Student Startups"
 * (IIC, Raghu Engineering College, 29 August 2026), summarised from the
 * official event report. Policy and scheme details from the report are
 * intentionally omitted because they change; link to official portals instead.
 */
export const fundingGuide = {
  source: "Summarised from the Funding Essentials for Student Startups session (29 August 2026), led by Yashwant Parchuri.",

  terms: [
    { term: "Angel investor", meaning: "An individual who invests personal money in early-stage companies, often at the idea or prototype stage. Angels usually invest first and may offer mentorship and introductions." },
    { term: "Venture capital", meaning: "Professional investment from funds backing high-growth startups. VCs seek large returns and often take a board seat." },
    { term: "Valuation", meaning: "What the company is judged to be worth when money comes in. It decides how much equity founders give up for a given amount." },
    { term: "Pre- and post-money", meaning: "Pre-money is the value before new investment; post-money is pre-money plus the investment. The investor's share is the investment divided by the post-money valuation." },
    { term: "Dilution", meaning: "The fall in an existing shareholder's percentage when new shares are issued. Every round dilutes founders, so plan your stake across rounds." },
    { term: "Cap table", meaning: "The record of who owns what. Investors look at it first, and an unclear one can delay or stop a deal." },
    { term: "Term sheet", meaning: "A non-binding summary of an investment's main terms, signed before the legal documents. Many of the terms that matter most are fixed here." },
    { term: "Liquidation preference", meaning: "An investor's right to be paid a set amount before others when the company is sold. It changes how sale proceeds are shared." },
    { term: "Vesting", meaning: "A schedule over which founders and employees earn their shares. It protects the company if a co-founder leaves early." },
    { term: "Convertible note / SAFE", meaning: "Money that converts into equity at a later round, usually with a valuation cap or discount — a way to raise early without fixing a valuation." },
    { term: "Burn rate and runway", meaning: "Burn rate is cash spent per month; runway is how many months the remaining cash lasts at that rate." },
    { term: "Traction", meaning: "Evidence of progress — customers, revenue, users or pilots. Early proof of demand helps you raise at a fair valuation." },
  ],

  sources: [
    { source: "Savings, family and friends", stage: "Idea to prototype", note: "Quick and flexible, but informal deals cause disputes. Put every arrangement in writing." },
    { source: "Angel investors", stage: "Pre-seed to seed", note: "Often bring mentorship and networks. Terms vary widely, so compare them." },
    { source: "Seed and early-stage funds", stage: "Seed", note: "Professional investors who usually expect a board seat and regular reporting." },
    { source: "Venture capital firms", stage: "Series A and later", note: "Larger amounts against growth milestones, with detailed due diligence." },
    { source: "Accelerators and incubators", stage: "Idea to early growth", note: "Mentorship, workspace and training. Some take equity or a fee — check the terms." },
    { source: "Government schemes", stage: "Idea to early growth", note: "Grants, debt and credit guarantees for eligible recognised startups. Eligibility changes, so verify on the official portal." },
  ],

  example: {
    rows: [
      { stage: "Incorporation", investment: "—", postMoney: "—", investors: "—", founders: "100%" },
      { stage: "Angel round (pre-money ₹4 crore)", investment: "₹1 crore", postMoney: "₹5 crore", investors: "Angel 20%", founders: "80%" },
      { stage: "Seed round (pre-money ₹8 crore)", investment: "₹2 crore", postMoney: "₹10 crore", investors: "Seed 20%, Angel 16%", founders: "64%" },
    ],
    note: "Illustrative figures, not from any real company. In the seed round, both the angel's and the founders' shares shrink by the same proportion.",
  },

  checklist: [
    { area: "Problem and customer", ready: "A clearly defined problem, who has it, and evidence from talking to them directly." },
    { area: "Product", ready: "A working prototype or MVP, with a plan for the next release." },
    { area: "Legal structure", ready: "Company incorporation, a founders' agreement and a clean cap table." },
    { area: "Intellectual property", ready: "Written IP assignment from every founder and early contributor. Check the college's IP policy if work began on campus." },
    { area: "Roles and vesting", ready: "Agreed roles and a vesting arrangement for each co-founder." },
    { area: "Financial model", ready: "Stated assumptions, expected burn rate, runway and how the money will be used." },
    { area: "Pitch deck", ready: "Problem, solution, market, traction, business model, team and the ask." },
    { area: "Data room", ready: "Incorporation documents, contracts, financials and IP records, organised for due diligence." },
    { area: "Advisers", ready: "A lawyer and an accountant who can review the term sheet before you sign." },
  ],

  mistakes: [
    { title: "Giving away too much too early", body: "Selling 40% of the company for a small first cheque leaves no room to negotiate later. Model dilution across several rounds first." },
    { title: "No founder vesting", body: "A co-founder who leaves after six months still holding a third of the company makes the startup hard to fund. Vesting prevents this." },
    { title: "Unclear IP ownership", body: "A prototype built in a college lab without an IP assignment stalls due diligence. Document ownership from day one." },
    { title: "An optimistic financial model", body: "Growth that early customers don't support costs investor trust. Build on stated, testable assumptions." },
    { title: "Signing without advice", body: "Participating preferences and broad board vetoes can quietly cut the founders' share of a sale. Have a lawyer review the term sheet." },
  ],
};
