// src/data/dummyData.js

export const dealsData = [
  {
    id: 1,
    client: 'Chandra Units',
    dealName: 'Chandra Deal',
    dealBudget: 3500,
    assignee: 'Michael Speed',
    status: 'Negotiating',
    icon: '🏢', // Placeholder for a client icon
    totalCosts: 0,
    totalRevenue: 3500,
  },
  {
    id: 2,
    client: 'Michael Speed',
    dealName: 'some deal 4',
    dealBudget: 12000,
    assignee: 'Michael Speed',
    status: 'Negotiating',
    icon: '👤',
    totalCosts: 0,
    totalRevenue: 12000,
  },
  {
    id: 3,
    client: 'Kiosk Black',
    dealName: 'Kiosk Project',
    dealBudget: 50000,
    assignee: 'Vivek Sharma',
    status: 'Kickback',
    icon: '🛒',
    totalCosts: 1000,
    totalRevenue: 50000,
  },
  {
    id: 4,
    client: 'Aqua Prime',
    dealName: 'Next Phase',
    dealBudget: 8000,
    assignee: 'Michael Speed',
    status: 'Negotiating',
    icon: '💧',
    totalCosts: 0,
    totalRevenue: 8000,
  },
  {
    id: 5,
    client: 'Zeta Corp',
    dealName: 'Big Contract',
    dealBudget: 75000,
    assignee: 'Vivek Sharma',
    status: 'Closed/Won',
    icon: '⭐',
    totalCosts: 500,
    totalRevenue: 75000,
  },
];

export const pipelineData = [
  { status: 'Negotiating', total: 23500, deals: dealsData.filter(d => d.status === 'Negotiating') },
  { status: 'Kickback', total: 50000, deals: dealsData.filter(d => d.status === 'Kickback') },
  { status: 'Closed/Won', total: 75000, deals: dealsData.filter(d => d.status === 'Closed/Won') },
  { status: 'Closed/Lost', total: 0, deals: [] },
  { status: 'Drafting', total: 0, deals: [] },
];

export const totalPipelineRevenue = dealsData.reduce((acc, deal) => acc + deal.dealBudget, 0);

// For the filter/assignee dropdown
export const assignees = [
    'admin/superadmin',
    'Michael Speed',
    'Vivek Sharma'
];