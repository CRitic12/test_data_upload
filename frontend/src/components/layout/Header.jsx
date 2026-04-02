import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '../ui/button';

const Header = ({ patient, maskPII, setMaskPII }) => {
  if (!patient) return null;

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm sticky top-0 z-10">
      <div className="px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{patient.profile.name}</h1>
          <p className="text-sm text-slate-500">
            Patient ID: <span className="font-mono text-teal-600">{patient.id}</span> | 
            Centre: <span className="font-mono text-teal-600">{patient.centreId}</span>
          </p>
        </div>
        <Button
          onClick={() => setMaskPII(!maskPII)}
          variant="outline"
          className="flex items-center gap-2 border-slate-300 hover:border-teal-500 hover:text-teal-600 rounded-lg transition-all duration-300"
        >
          {maskPII ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span className="font-medium">{maskPII ? 'Show' : 'Hide'} PII</span>
        </Button>
      </div>
    </header>
  );
};

export default Header;
