import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Switch } from '../ui/switch';
import { Stethoscope } from 'lucide-react';

const ClinicalHistory = ({ patientData, setPatientData }) => {
  const updateComorbiditiy = (field, value) => {
    setPatientData({
      ...patientData,
      clinicalHistory: {
        ...patientData.clinicalHistory,
        comorbidities: {
          ...patientData.clinicalHistory.comorbidities,
          [field]: value
        }
      }
    });
  };

  const updateHabits = (field, value) => {
    setPatientData({
      ...patientData,
      clinicalHistory: {
        ...patientData.clinicalHistory,
        habits: {
          ...patientData.clinicalHistory.habits,
          [field]: value
        }
      }
    });
  };

  const updateSunExposure = (field, value) => {
    setPatientData({
      ...patientData,
      clinicalHistory: {
        ...patientData.clinicalHistory,
        sunExposure: {
          ...patientData.clinicalHistory.sunExposure,
          [field]: value
        }
      }
    });
  };

  const comorbidities = patientData.clinicalHistory.comorbidities;
  const habits = patientData.clinicalHistory.habits;
  const sunExposure = patientData.clinicalHistory.sunExposure;

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
            <Stethoscope className="w-6 h-6 text-teal-600" />
            Comorbidities
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* CAD */}
            <Card className={`p-4 border-2 transition-all duration-300 rounded-xl ${
              comorbidities.cad ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-slate-300'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-slate-800 font-semibold">Coronary Artery Disease</Label>
                <Switch
                  checked={comorbidities.cad}
                  onCheckedChange={(checked) => updateComorbiditiy('cad', checked)}
                />
              </div>
            </Card>

            {/* Diabetes */}
            <Card className={`p-4 border-2 transition-all duration-300 rounded-xl ${
              comorbidities.diabetes.has ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-slate-300'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <Label className="text-slate-800 font-semibold">Diabetes Mellitus</Label>
                <Switch
                  checked={comorbidities.diabetes.has}
                  onCheckedChange={(checked) => 
                    updateComorbiditiy('diabetes', { ...comorbidities.diabetes, has: checked })
                  }
                />
              </div>
              {comorbidities.diabetes.has && (
                <div className="space-y-3 mt-3 pt-3 border-t border-teal-200">
                  <Input
                    placeholder="Duration (e.g., 5 years)"
                    value={comorbidities.diabetes.duration}
                    onChange={(e) => 
                      updateComorbiditiy('diabetes', { ...comorbidities.diabetes, duration: e.target.value })
                    }
                    className="border-teal-300 focus:border-teal-500 rounded-lg text-sm"
                  />
                  <Input
                    placeholder="Medications"
                    value={comorbidities.diabetes.drugs}
                    onChange={(e) => 
                      updateComorbiditiy('diabetes', { ...comorbidities.diabetes, drugs: e.target.value })
                    }
                    className="border-teal-300 focus:border-teal-500 rounded-lg text-sm"
                  />
                </div>
              )}
            </Card>

            {/* Hypertension */}
            <Card className={`p-4 border-2 transition-all duration-300 rounded-xl ${
              comorbidities.hypertension ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-slate-300'
            }`}>
              <div className="flex items-center justify-between">
                <Label className="text-slate-800 font-semibold">Hypertension</Label>
                <Switch
                  checked={comorbidities.hypertension}
                  onCheckedChange={(checked) => updateComorbiditiy('hypertension', checked)}
                />
              </div>
            </Card>

            {/* Renal Stone */}
            <Card className={`p-4 border-2 transition-all duration-300 rounded-xl ${
              comorbidities.renalStone.has ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-slate-300'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <Label className="text-slate-800 font-semibold">Renal Stone</Label>
                <Switch
                  checked={comorbidities.renalStone.has}
                  onCheckedChange={(checked) => 
                    updateComorbiditiy('renalStone', { ...comorbidities.renalStone, has: checked })
                  }
                />
              </div>
              {comorbidities.renalStone.has && (
                <div className="flex items-center gap-3 mt-3 pt-3 border-t border-teal-200">
                  <Label className="text-sm text-slate-700">Surgery Done</Label>
                  <Switch
                    checked={comorbidities.renalStone.surgery}
                    onCheckedChange={(checked) => 
                      updateComorbiditiy('renalStone', { ...comorbidities.renalStone, surgery: checked })
                    }
                  />
                </div>
              )}
            </Card>

            {/* Celiac */}
            <Card className={`p-4 border-2 transition-all duration-300 rounded-xl ${
              comorbidities.celiac ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-slate-300'
            }`}>
              <div className="flex items-center justify-between">
                <Label className="text-slate-800 font-semibold">Celiac Disease</Label>
                <Switch
                  checked={comorbidities.celiac}
                  onCheckedChange={(checked) => updateComorbiditiy('celiac', checked)}
                />
              </div>
            </Card>

            {/* Pancreatic Disease */}
            <Card className={`p-4 border-2 transition-all duration-300 rounded-xl ${
              comorbidities.pancreaticDisease ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-slate-300'
            }`}>
              <div className="flex items-center justify-between">
                <Label className="text-slate-800 font-semibold">Pancreatic Disease</Label>
                <Switch
                  checked={comorbidities.pancreaticDisease}
                  onCheckedChange={(checked) => updateComorbiditiy('pancreaticDisease', checked)}
                />
              </div>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-xl text-slate-800">Sun Exposure & Lifestyle</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Body Part Exposed</Label>
              <Input
                value={sunExposure.bodyPart}
                onChange={(e) => updateSunExposure('bodyPart', e.target.value)}
                placeholder="e.g., Arms, Face"
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Skin Color</Label>
              <Select value={sunExposure.skinColor} onValueChange={(value) => updateSunExposure('skinColor', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Time of Day</Label>
              <Select value={sunExposure.timeOfDay} onValueChange={(value) => updateSunExposure('timeOfDay', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Morning">Morning</SelectItem>
                  <SelectItem value="Afternoon">Afternoon</SelectItem>
                  <SelectItem value="Evening">Evening</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-xl text-slate-800">Habits</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Smoking Status</Label>
              <Select value={habits.smoker} onValueChange={(value) => updateHabits('smoker', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="No">No</SelectItem>
                  <SelectItem value="Yes">Yes</SelectItem>
                  <SelectItem value="Former">Former</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Alcohol Consumption</Label>
              <Select value={habits.alcohol} onValueChange={(value) => updateHabits('alcohol', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="No">No</SelectItem>
                  <SelectItem value="Occasional">Occasional</SelectItem>
                  <SelectItem value="Regular">Regular</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Diet Type</Label>
              <Select value={habits.diet} onValueChange={(value) => updateHabits('diet', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Veg">Vegetarian</SelectItem>
                  <SelectItem value="Non-Veg">Non-Vegetarian</SelectItem>
                  <SelectItem value="Vegan">Vegan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Diet Frequency</Label>
              <Select value={habits.dietFrequency} onValueChange={(value) => updateHabits('dietFrequency', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Daily">Daily</SelectItem>
                  <SelectItem value="Weekly">Weekly</SelectItem>
                  <SelectItem value="Monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClinicalHistory;
