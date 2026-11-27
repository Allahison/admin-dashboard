import type { User } from './types'

export const initialUsers: User[] = [
  { id: 'u-1001', name: 'Ayesha Khan', email: 'ayesha.khan@northstar.example', role: 'Admin', status: 'Active', joinedAt: '2025-01-08' },
  { id: 'u-1002', name: 'Hamza Ali', email: 'hamza.ali@northstar.example', role: 'Editor', status: 'Active', joinedAt: '2025-01-16' },
  { id: 'u-1003', name: 'Fatima Ahmed', email: 'fatima.ahmed@northstar.example', role: 'Viewer', status: 'Invited', joinedAt: '2025-02-02' },
  { id: 'u-1004', name: 'Bilal Hussain', email: 'bilal.hussain@northstar.example', role: 'Editor', status: 'Active', joinedAt: '2025-02-15' },
  { id: 'u-1005', name: 'Zara Malik', email: 'zara.malik@northstar.example', role: 'Viewer', status: 'Suspended', joinedAt: '2025-03-01' },
  { id: 'u-1006', name: 'Usman Shah', email: 'usman.shah@northstar.example', role: 'Admin', status: 'Active', joinedAt: '2025-03-12' },
  { id: 'u-1007', name: 'Mariam Siddiqui', email: 'mariam.siddiqui@northstar.example', role: 'Editor', status: 'Invited', joinedAt: '2025-04-04' },
  { id: 'u-1008', name: 'Ahmed Raza', email: 'ahmed.raza@northstar.example', role: 'Viewer', status: 'Active', joinedAt: '2025-04-21' },
]
