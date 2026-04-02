import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Search, Trash2, Edit } from 'lucide-react';
import { getPatientById, deletePatient } from '../../utils/localStorage';
import { toast } from '../../hooks/use-toast';

const SearchPatient = ({ onPatientSelect }) => {
  const [searchId, setSearchId] = useState('');
  const [foundPatient, setFoundPatient] = useState(null);

  const handleSearch = () => {
    if (!searchId) {
      toast({
        title: 'Enter Patient ID',
        description: 'Please enter a valid patient ID to search.',
        variant: 'destructive',
      });
      return;
    }

    const patient = getPatientById(searchId);
    if (patient) {
      setFoundPatient(patient);
      toast({
        title: 'Patient Found',
        description: `Found record for ${patient.profile.name}`,
      });
    } else {
      setFoundPatient(null);
      toast({
        title: 'Not Found',
        description: 'No patient found with this ID.',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete patient ${foundPatient.id}?`)) {
      deletePatient(foundPatient.id);
      toast({
        title: 'Patient Deleted',
        description: 'Patient record has been removed.',
      });
      setFoundPatient(null);
      setSearchId('');
    }
  };

  const handleModify = () => {
    onPatientSelect(foundPatient);
    toast({
      title: 'Edit Mode',
      description: 'You can now modify patient details.',
    });
  };

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
            <Search className="w-6 h-6 text-teal-600" />
            Search Patient
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-1 space-y-2">
              <Label htmlFor="searchId" className="text-slate-700 font-medium">Patient ID</Label>
              <Input
                id="searchId"
                type="text"
                placeholder="Enter patient ID (e.g., FLS001)"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
            <Button
              onClick={handleSearch}
              className="self-end bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white rounded-lg px-8 py-6 shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>

          {foundPatient && (
            <Card className="bg-gradient-to-br from-teal-50 to-white border-teal-200 rounded-xl">
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Name</p>
                    <p className="font-semibold text-slate-800">{foundPatient.profile.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Age / Sex</p>
                    <p className="font-semibold text-slate-800">{foundPatient.profile.age} / {foundPatient.profile.sex}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Centre ID</p>
                    <p className="font-semibold text-slate-800">{foundPatient.centreId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Marital Status</p>
                    <p className="font-semibold text-slate-800">{foundPatient.profile.maritalStatus}</p>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-teal-200">
                  <Button
                    onClick={handleModify}
                    className="flex-1 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white rounded-lg shadow-md transition-all duration-300"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Modify Record
                  </Button>
                  <Button
                    onClick={handleDelete}
                    variant="destructive"
                    className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-lg shadow-md transition-all duration-300"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Record
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SearchPatient;
