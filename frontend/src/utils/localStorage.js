// LocalStorage utilities for Patient Data Upload application

export const getPatients = () => {
  const data = localStorage.getItem('fls_patients');
  return data ? JSON.parse(data) : [];
};

export const getPatientById = (id) => {
  const patients = getPatients();
  return patients.find(p => p.id === id);
};

export const authenticatePatient = (id, password, centreId) => {
  const patients = getPatients();
  const normalizedId = id ? id.trim().toLowerCase() : '';
  const normalizedCentre = centreId ? centreId.trim().toLowerCase() : '';
  const normalizedPassword = password ? password.trim() : '';

  const patient = patients.find(p =>
    (p.id || '').toLowerCase() === normalizedId &&
    (p.password || '').trim() === normalizedPassword &&
    (p.centreId || '').toLowerCase() === normalizedCentre
  );
  return patient || null;
};

export const savePatient = (patientData) => {
  const patients = getPatients();
  const index = patients.findIndex(p => p.id === patientData.id);
  
  if (index !== -1) {
    patients[index] = patientData;
  } else {
    patients.push(patientData);
  }
  
  localStorage.setItem('fls_patients', JSON.stringify(patients));
  return true;
};

export const deletePatient = (id) => {
  const patients = getPatients();
  const filtered = patients.filter(p => p.id !== id);
  localStorage.setItem('fls_patients', JSON.stringify(filtered));
  return true;
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('fls_current_user');
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user) => {
  localStorage.setItem('fls_current_user', JSON.stringify(user));
};

export const logout = () => {
  localStorage.removeItem('fls_current_user');
};
