export type Doctor = { id: string; name: string; speciality: string; address: string; phone: string };

// Sample data only: replace with real clinics (we will use a places API later).
export const doctors: Doctor[] = [
  { id: '1', name: 'Sample Chest Clinic', speciality: 'Pulmonologist', address: 'Main Road, Your City', phone: '+910000000001' },
  { id: '2', name: 'Sample Care Hospital', speciality: 'General Physician', address: 'Station Road, Your City', phone: '+910000000002' },
  { id: '3', name: 'Sample TB Centre', speciality: 'TB Specialist', address: 'Civil Hospital Area, Your City', phone: '+910000000003' },
];