export const DIVISIONS = [
  { id: 'bakery', name: 'Bakery', icon: 'ChefHat', color: 'text-amber-500' },
  { id: 'dining', name: 'Dining', icon: 'Utensils', color: 'text-emerald-500' },
  { id: 'games', name: 'Games', icon: 'Gamepad2', color: 'text-blue-500' },
  { id: 'lounge', name: 'Lounge', icon: 'Wine', color: 'text-purple-500' },
  { id: 'market', name: 'Market', icon: 'Store', color: 'text-cyan-500' },
  { id: 'water', name: 'Water', icon: 'Droplets', color: 'text-sky-400' },
];

export const MOCK_PRODUCTS = [
  { id: "PRD-B-001", name: "Raspberry Velvet Cake", division: "bakery", price: 45000, stock: 5, sensitivity: "high" },
  { id: "PRD-B-002", name: "Sourdough Loaf", division: "bakery", price: 3500, stock: 24, sensitivity: "low" },
  { id: "PRD-D-001", name: "Chateau Margaux 2015", division: "dining", price: 850000, stock: 2, sensitivity: "high" },
  { id: "PRD-G-001", name: "VR Rig Hours", division: "games", price: 15000, stock: 10, sensitivity: "low" },
  { id: "PRD-L-001", name: "Dom Perignon", division: "lounge", price: 250000, stock: 8, sensitivity: "high" },
  { id: "PRD-W-001", name: "Premium Still (Batch #901)", division: "water", price: 500, stock: 5000, sensitivity: "low" },
];

export const MOCK_REQUESTS = [
  { 
    id: "REQ-001", 
    requester: "Staff Ahmed", 
    division: "water", 
    action: "Refund Annual Subscription", 
    reason: "Customer relocation - User #882", 
    status: "pending_hod", 
    timestamp: "2024-03-20T10:00:00Z" 
  },
  { 
    id: "REQ-002", 
    requester: "HOD Bakery", 
    division: "bakery", 
    action: "Bulk Price Change (+15%)", 
    reason: "Wheat flour supply cost surge", 
    status: "pending_admin", 
    timestamp: "2024-03-20T11:30:00Z" 
  },
  { 
    id: "REQ-003", 
    requester: "Staff Elena", 
    division: "dining", 
    action: "Comp Meal 100%", 
    reason: "Critical delay in VIP Table #4", 
    status: "pending_hod", 
    timestamp: "2024-03-20T12:15:00Z" 
  },
];