import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

// --- OFFICIAL CREDENTIALS ---
const VALID_CENTERS = {
  "PGI": { password: "@Centre01", apiKey: "test_secret_key_pgi", name: "PGIMER , Chandigarh" },
  "AIIMSB": { password: "@Centre02", apiKey: "test_secret_key_aiimsb", name: "AIIMS, Bhubhneshwar" },
  "AIIMSD": { password: "@Centre03", apiKey: "test_secret_key_aiimsd", name: "AIIMS, New Delhi" },
  "AIIMSJ": { password: "@Centre04", apiKey: "test_secret_key_aiimsj", name: "AIIMS, Jodhpur" },
  "KEM": { password: "@Centre05", apiKey: "test_secret_key_kem", name: "KEM Hospital, Mumbai" },
  "BMC": { password: "@Centre06", apiKey: "test_secret_key_bmc", name: "Banglore Medical College , Bengaluru" },
  "JIPMER": { password: "@Centre07", apiKey: "test_secret_key_jipmer", name: "JIPMER, Puducherry" },
  "RIMS": { password: "@Centre08", apiKey: "test_secret_key_rims", name: "RIMS , Imphal" },
  "SDJ": { password: "@Centre09", apiKey: "test_secret_key_sdj", name: "Safdarjung Hospital , New Delhi" },
  "GMCH": { password: "@Centre10", apiKey: "test_secret_key_gmch", name: "GMCH-32 , Chandigarh" },
  "ILBS": { password: "@Centre11", apiKey: "test_secret_key_ilbs", name: "ILBS, New Delhi" },
  "ICMRRMRC": { password: "@Centre12", apiKey: "test_secret_key_icmrrmrc", name: "ICMR-RMRC , Bhubhneshwar" },
  "ICMRNICHDR": { password: "@Centre13", apiKey: "test_secret_key_icmrnichdr", name: "ICMR-NICHDR , New Delhi" },
  "ICMRD": { password: "@Centre14", apiKey: "test_secret_key_icmrd", name: "ICMR , New Delhi" }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('astra_auth_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = (centerId, password) => {
    const upperCenterId = centerId.trim().toUpperCase();
    const center = VALID_CENTERS[upperCenterId];

    if (center && center.password === password) {
      const userData = {
        id: upperCenterId,
        name: center.name,
        apiKey: center.apiKey 
      };
      
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('astra_auth_user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: "Invalid Center ID or Password" };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('astra_auth_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);