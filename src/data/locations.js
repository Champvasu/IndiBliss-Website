import { company } from '../config/companyConfig'
export const locations = company.locations

// Assign approved photographs when available; these labels do not assert facility equipment or processes.
export const facilityImages = [
  { label: 'Factory exterior', image: null },
  { label: 'Production machinery', image: null },
  { label: 'Bottling operations', image: null },
  { label: 'Water purification facilities', image: null },
  { label: 'Quality testing facilities', image: null },
]
