// Mock data structure for Patient Data Upload application

export const samplePatients = [
  {
    id: 'FLS001',
    password: 'patient123',
    centreId: 'CENT001',
    profile: {
      name: 'John Doe',
      age: 68,
      sex: 'Male',
      maritalStatus: 'Married',
      address: '123 Medical Street, Healthcare City',
      mobile: '+1234567890',
      whatsapp: '+1234567890',
      email: 'john.doe@example.com',
      education: 'Graduate',
      handedness: 'Right',
      familyType: 'Nuclear'
    },
    clinicalHistory: {
      comorbidities: {
        cad: false,
        diabetes: { has: true, duration: '5 years', drugs: 'Metformin', complications: ['Neuropathy'] },
        hypertension: true,
        renalStone: { has: false, surgery: false },
        celiac: false,
        pancreaticDisease: false
      },
      sunExposure: {
        bodyPart: 'Arms',
        skinColor: 'Fair',
        timeOfDay: 'Morning'
      },
      habits: {
        smoker: 'No',
        alcohol: 'Occasional',
        diet: 'Non-Veg',
        dietFrequency: 'Weekly'
      }
    },
    fractureEvent: {
      classification: 'Intertrochanteric',
      date: '2024-01-15',
      location: 'Indoor',
      cause: 'Fall',
      fraxScore: 15.5,
      fallDetails: {
        height: '1.5m',
        obstruction: 'Yes',
        lighting: 'Poor',
        floorSurface: 'Tile'
      }
    },
    investigations: {
      biochemistry: {
        calcium: { baseline: 9.2, month3: 9.5, month6: 9.4, month12: 9.3, refRange: '8.5-10.2' },
        vitD: { baseline: 18, month3: 32, month6: 35, month12: 38, refRange: '30-100' },
        phosphorus: { baseline: 3.5, month3: 3.6, month6: 3.5, month12: 3.7, refRange: '2.5-4.5' }
      },
      hrpqct: {
        ttvBMD: { baseline: 245, month3: 248, month6: 252, month12: 258, refRange: '250-350' },
        tbN: { baseline: 1.8, month3: 1.9, month6: 2.0, month12: 2.1, refRange: '1.5-2.5' }
      }
    },
    radiology: [],
    outcomes: {
      walkingStatus: 'Stick',
      secondaryFracture: false,
      mortality: { occurred: false, date: null, cause: null }
    }
  }
];

export const initializePatientData = () => {
  const existing = localStorage.getItem('fls_patients');
  if (!existing) {
    localStorage.setItem('fls_patients', JSON.stringify(samplePatients));
  }
};
