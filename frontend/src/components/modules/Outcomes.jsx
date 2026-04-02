import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { TrendingUp } from 'lucide-react';

const Outcomes = ({ patientData, setPatientData }) => {
  const updateOutcomes = (field, value) => {
    setPatientData({
      ...patientData,
      outcomes: {
        ...patientData.outcomes,
        [field]: value
      }
    });
  };

  const updateMortality = (field, value) => {
    setPatientData({
      ...patientData,
      outcomes: {
        ...patientData.outcomes,
        mortality: {
          ...patientData.outcomes.mortality,
          [field]: value
        }
      }
    });
  };

  const outcomes = patientData.outcomes;

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-teal-600" />
            Follow-up & Outcomes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label className="text-slate-700 font-medium">Walking Status</Label>
            <Select value={outcomes.walkingStatus} onValueChange={(value) => updateOutcomes('walkingStatus', value)}>
              <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Independent">Independent</SelectItem>
                <SelectItem value="Stick">With Stick</SelectItem>
                <SelectItem value="Walker">With Walker</SelectItem>
                <SelectItem value="Wheelchair">Wheelchair</SelectItem>
                <SelectItem value="Bedridden">Bedridden</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card className={`p-4 border-2 transition-all duration-300 rounded-xl ${
            outcomes.secondaryFracture ? 'border-red-500 bg-red-50' : 'border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-slate-800 font-semibold">Secondary Fracture</Label>
                <p className="text-xs text-slate-600 mt-1">Has the patient experienced another fracture?</p>
              </div>
              <Switch
                checked={outcomes.secondaryFracture}
                onCheckedChange={(checked) => updateOutcomes('secondaryFracture', checked)}
              />
            </div>
          </Card>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-xl text-slate-800">Mortality Data</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Card className={`p-4 border-2 transition-all duration-300 rounded-xl ${
            outcomes.mortality.occurred ? 'border-red-500 bg-red-50' : 'border-slate-200'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <Label className="text-slate-800 font-semibold">Mortality Occurred</Label>
              <Switch
                checked={outcomes.mortality.occurred}
                onCheckedChange={(checked) => updateMortality('occurred', checked)}
              />
            </div>
            
            {outcomes.mortality.occurred && (
              <div className="space-y-4 mt-4 pt-4 border-t border-red-200">
                <div className="space-y-2">
                  <Label className="text-slate-700 font-medium">Date of Death</Label>
                  <Input
                    type="date"
                    value={outcomes.mortality.date || ''}
                    onChange={(e) => updateMortality('date', e.target.value)}
                    className="border-red-300 focus:border-red-500 focus:ring-red-500 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-700 font-medium">Cause of Death</Label>
                  <Input
                    value={outcomes.mortality.cause || ''}
                    onChange={(e) => updateMortality('cause', e.target.value)}
                    placeholder="Enter cause of death"
                    className="border-red-300 focus:border-red-500 focus:ring-red-500 rounded-lg"
                  />
                </div>
              </div>
            )}
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default Outcomes;
