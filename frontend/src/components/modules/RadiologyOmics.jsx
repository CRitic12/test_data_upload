import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { ScanLine, Upload, FileImage, FileText, Dna, CheckCircle2 } from 'lucide-react';
import { toast } from '../../hooks/use-toast';

const RadiologyOmics = ({ patientData, setPatientData }) => {
  const [uploadedFiles, setUploadedFiles] = useState({
    radiology: [],
    reports: [],
    omics: []
  });
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = (type, files) => {
    setUploading(true);
    
    // Simulate file upload
    setTimeout(() => {
      const fileArray = Array.from(files).map(file => ({
        name: file.name,
        size: file.size,
        type: file.type,
        uploadedAt: new Date().toISOString()
      }));
      
      setUploadedFiles(prev => ({
        ...prev,
        [type]: [...prev[type], ...fileArray]
      }));
      
      setUploading(false);
      toast({
        title: 'Upload Successful',
        description: `${fileArray.length} file(s) uploaded successfully`,
      });
    }, 1500);
  };

  const UploadZone = ({ type, accept, icon: Icon, title, description }) => (
    <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl hover:shadow-2xl transition-all duration-300">
      <CardHeader>
        <CardTitle className="text-lg text-slate-800 flex items-center gap-2">
          <Icon className="w-5 h-5 text-teal-600" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-teal-500 hover:bg-teal-50 transition-all duration-300">
          <input
            type="file"
            id={`upload-${type}`}
            multiple
            accept={accept}
            onChange={(e) => handleFileUpload(type, e.target.files)}
            className="hidden"
          />
          <label htmlFor={`upload-${type}`} className="cursor-pointer">
            <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-sm text-slate-600 font-medium">{description}</p>
            <p className="text-xs text-slate-500 mt-2">or click to browse</p>
          </label>
        </div>
        
        {uploadedFiles[type].length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-700">Uploaded Files:</p>
            {uploadedFiles[type].map((file, index) => (
              <div key={index} className="flex items-center gap-2 p-3 bg-teal-50 rounded-lg border border-teal-200">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-800 font-medium truncate">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(2)} KB</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
            <ScanLine className="w-6 h-6 text-teal-600" />
            Advanced Uploads
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-600 mb-6">
            Upload radiology scans, clinical reports, and genomics data for comprehensive patient analysis.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <UploadZone
          type="radiology"
          accept=".dcm,.jpg,.jpeg,.png"
          icon={FileImage}
          title="Radiology Scans"
          description="Drag & drop DICOM, CT, DEXA, or X-Ray images"
        />
        
        <UploadZone
          type="reports"
          accept=".pdf"
          icon={FileText}
          title="Clinical Reports"
          description="Upload discharge summaries & prescriptions"
        />
        
        <UploadZone
          type="omics"
          accept=".csv,.json,.vcf"
          icon={Dna}
          title="Omics Data"
          description="Import genomic markers & biomarkers"
        />
      </div>

      {uploadedFiles.omics.length > 0 && (
        <Card className="backdrop-blur-sm bg-gradient-to-br from-teal-50 to-white border-teal-200 shadow-xl rounded-xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Dna className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-slate-800">Genomics Data Processed</p>
                <p className="text-sm text-slate-600">Genomic markers extracted and ready for analysis</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default RadiologyOmics;
