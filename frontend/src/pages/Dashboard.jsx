import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import localforage from 'localforage';
import { useAuth } from '../context/AuthContext';
import { toast } from '../hooks/use-toast';
import { FileUp, Upload } from 'lucide-react'; // Added icons for the new file tab

// Layout Components
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';

// Medical Modules
import PatientProfile from '../components/modules/PatientProfile';
import ClinicalHistory from '../components/modules/ClinicalHistory';
import FractureEvent from '../components/modules/FractureEvent';
import Investigations from '../components/modules/Investigations';
import Outcomes from '../components/modules/Outcomes';

// UI Components for File Upload
import { Progress } from '../components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';

// --- Production Configuration ---
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://127.0.0.1:8000/api";

// Initialize Offline Storage
localforage.config({
  name: "AstraMedicalPipeline",
  storeName: "offline_patients"
});

const Dashboard = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  
  // UI States
  const [activeModule, setActiveModule] = useState('profile');
  const [maskPII, setMaskPII] = useState(false);
  
  // File Upload & Network States
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isNetworkDown, setIsNetworkDown] = useState(false);
  const [offlineQueueCount, setOfflineQueueCount] = useState(0);

  const initialPatientState = {
    id: "Pending Save", 
    profile: {
      dateOfVisit: "", visitTimepoint: "", 
      name: "", age: "", sex: "", maritalStatus: "", handedness: "",
      address: "", mobile: "", whatsapp: "", landline: "", email: "", 
      profession: "", education: "", familyType: "" 
    },
    clinicalHistory: { 
      comorbidities: {
        cad: false,
        diabetes: { has: false, duration: "", drugs: "" },
        hypertension: false,
        renalStone: { has: false, surgery: false },
        celiac: false,
        pancreaticDisease: false
      }, 
      habits: {
        smoker: "", alcohol: "", diet: "", dietFrequency: "",
        walkingPace: "", 
        hoursOnActivities: { 
          physicalExercise: "",
          cycling: "",
          walking: "",
          houseworkChildcare: "",
          gardeningDIY: ""
        }
      },
      sunExposure: {
        bodyPart: "", skinColor: "", timeOfDay: ""
      }
    },
    fractureEvent: { 
      classification: "", date: "", location: "", cause: "", fraxScore: "",
      fallDetails: {
        height: "", obstruction: "", lighting: "", floorSurface: ""
      }
    },
    investigations: { 
      biochemistry: {
        calcium: { baseline: '', month3: '', month6: '', month12: '', refRange: '8.5-10.5' },
        vitD: { baseline: '', month3: '', month6: '', month12: '', refRange: '30-100' },
        phosphorus: { baseline: '', month3: '', month6: '', month12: '', refRange: '2.5-4.5' }
      },
      hrpqct: {
        ttvBMD: { baseline: '', month3: '', month6: '', month12: '', refRange: '?' },
        tbN: { baseline: '', month3: '', month6: '', month12: '', refRange: '?' }
      }
    },
    outcomes: { 
      whenStartedWalking: "", 
      walkingStatus: "", 
      followUpOfSurgery: "", 
      secondaryFracture: false, 
      secondaryFractureManagement: "", 
      complicationOfSurgery: "", 
      daysConfinedToBed: "", 
      routineActivityResumed: "", 
      dvtProphylaxisDuration: "", 
      mortality: { 
        occurred: false, date: "", cause: ""
      }
    }
  };

  const [patientData, setPatientData] = useState(initialPatientState);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
    checkOfflineQueue();
  }, [isAuthenticated, navigate]);

  const checkOfflineQueue = async () => {
    const keys = await localforage.keys();
    setOfflineQueueCount(keys.length);
  };

  const handleSave = async () => {
    if (!patientData.profile.name) {
      toast({ title: "Validation Error", description: "Patient Name is required.", variant: "destructive" });
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    setIsNetworkDown(false);

// DYNAMIC AUTH: Pull the secure API key from the currently logged-in user
    const centerApiKey = user?.apiKey; 

    if (!centerApiKey) {
      toast({ title: "Authentication Error", description: "Missing Center API Key. Please log in again.", variant: "destructive" });
      return;
    }
    
    try {
      const textResponse = await axios.post(`${API_BASE_URL}/patients`, {
        patient_profile: patientData.profile,
        clinical_history: patientData.clinicalHistory,
        fracture_event: patientData.fractureEvent,
        investigations: patientData.investigations,
        outcomes: patientData.outcomes
      }, {
        headers: { "x-api-key": centerApiKey }
      });

      const { patient_id, education_pin } = textResponse.data;

      if (selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile);

        await axios.post(`${API_BASE_URL}/patients/${patient_id}/files`, formData, {
          headers: { 
            "x-api-key": centerApiKey,
            "Content-Type": "multipart/form-data" 
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percentCompleted);
          }
        });
      }

      toast({
        title: "Success: Patient Transmitted",
        description: `Database ID: ${patient_id} | Education App PIN: ${education_pin}`,
      });
      
      setPatientData(initialPatientState);
      setSelectedFile(null);
      setActiveModule('profile'); // Send them back to the start

    } catch (error) {
      console.error("Upload Failed:", error);
      if (!error.response) {
        setIsNetworkDown(true);
        const queueId = `queued_${Date.now()}`;
        await localforage.setItem(queueId, { payload: patientData, timestamp: new Date().toISOString() });
        checkOfflineQueue();
        toast({ title: "Network Offline - Data Queued", description: "Your text data has been saved to this device.", variant: "destructive" });
      } else {
        toast({ title: "Server Error", description: error.response.data.detail || "An error occurred.", variant: "destructive" });
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to clear the current form?')) {
      setPatientData(initialPatientState);
      setSelectedFile(null);
    }
  };

  const renderModule = () => {
    const props = { patientData, setPatientData, maskPII };
    switch (activeModule) {
      case 'profile': return <PatientProfile {...props} />;
      case 'clinical': return <ClinicalHistory {...props} />;
      case 'fracture': return <FractureEvent {...props} />;
      case 'investigations': return <Investigations {...props} />;
      case 'outcomes': return <Outcomes {...props} />;
      case 'files': 
        return (
          <div className="bg-white rounded-xl shadow-sm border p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2 mb-2">
                <FileUp className="w-6 h-6 text-teal-600" />
                Radiology & File Upload
              </h2>
              <p className="text-slate-600">Attach DICOM, PDF, or DEXA scans for this patient. The file will be securely transmitted when you click 'Save My Data' on the sidebar.</p>
            </div>
            
            <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-teal-500 hover:bg-teal-50 transition-all duration-300">
               <input 
                type="file" 
                id="file-upload"
                onChange={(e) => setSelectedFile(e.target.files[0])} 
                className="hidden"
              />
              <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                <Upload className="w-12 h-12 text-slate-400 mb-4" />
                <span className="text-sm font-semibold text-teal-700 bg-teal-100 px-6 py-3 rounded-full hover:bg-teal-200 transition-colors shadow-sm">
                  {selectedFile ? selectedFile.name : "Click to Browse for Files"}
                </span>
                <span className="text-xs text-slate-500 mt-4">PDF, DICOM, or Images (Max 500MB)</span>
              </label>
            </div>

            {isUploading && (
              <div className="mt-8 space-y-2 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex justify-between text-sm font-medium text-teal-700">
                  <span>Transmitting Securely to Hub...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2 bg-slate-200" />
              </div>
            )}
          </div>
        );
      default: return <PatientProfile {...props} />;
    }
  };

  const headerPatient = {
    profile: { name: patientData.profile.name || "New Patient" },
    id: "Pending Save",
    centreId: user?.id || "Unknown"
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50">
      <Sidebar 
        activeModule={activeModule} 
        setActiveModule={setActiveModule}
        onSave={handleSave}
        onDelete={handleDelete}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header patient={headerPatient} maskPII={maskPII} setMaskPII={setMaskPII} />
        
        {isNetworkDown && (
          <Alert variant="destructive" className="m-4 bg-red-50 border-red-500 max-w-7xl mx-auto">
            <AlertTitle>Server Disconnected</AlertTitle>
            <AlertDescription>
              We cannot reach the secure server. You have {offlineQueueCount} patient(s) safely queued on this device.
            </AlertDescription>
          </Alert>
        )}

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-8 py-8">
            {renderModule()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;