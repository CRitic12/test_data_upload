import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Activity } from 'lucide-react';

const FractureEvent = ({ patientData, setPatientData }) => {
  const updateFracture = (field, value) => {
    setPatientData({
      ...patientData,
      fractureEvent: {
        ...patientData.fractureEvent,
        [field]: value
      }
    });
  };

  const updateFallDetails = (field, value) => {
    setPatientData({
      ...patientData,
      fractureEvent: {
        ...patientData.fractureEvent,
        fallDetails: {
          ...patientData.fractureEvent.fallDetails,
          [field]: value
        }
      }
    });
  };

  const fracture = patientData.fractureEvent;

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
            <Activity className="w-6 h-6 text-teal-600" />
            Fracture Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* --- NEW: Simple Dropdown replacing the Femur SVG --- */}
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Fracture Classification</Label>
              <Select value={fracture.classification} onValueChange={(value) => updateFracture('classification', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue placeholder="Select classification" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Neck">Neck Fracture</SelectItem>
                  <SelectItem value="Intertrochanteric">Intertrochanteric</SelectItem>
                  <SelectItem value="Subtrochanteric">Subtrochanteric</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Date of Fracture</Label>
              <Input
                type="date"
                value={fracture.date}
                onChange={(e) => updateFracture('date', e.target.value)}
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Location</Label>
              <Select value={fracture.location} onValueChange={(value) => updateFracture('location', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Indoor">Indoor</SelectItem>
                  <SelectItem value="Outdoor">Outdoor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Cause</Label>
              <Select value={fracture.cause} onValueChange={(value) => updateFracture('cause', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fall">Fall</SelectItem>
                  <SelectItem value="RTA">Road Traffic Accident</SelectItem>
                  <SelectItem value="Sports">Sports Injury</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">FRAX Score</Label>
              <Input
                type="number"
                step="0.1"
                value={fracture.fraxScore}
                onChange={(e) => updateFracture('fraxScore', parseFloat(e.target.value))}
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-xl text-slate-800">Fall Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Height of Fall</Label>
              <Input
                value={fracture.fallDetails.height}
                onChange={(e) => updateFallDetails('height', e.target.value)}
                placeholder="e.g., 1.5m"
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Obstruction Present</Label>
              <Select value={fracture.fallDetails.obstruction} onValueChange={(value) => updateFallDetails('obstruction', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Yes">Yes</SelectItem>
                  <SelectItem value="No">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Lighting Condition</Label>
              <Select value={fracture.fallDetails.lighting} onValueChange={(value) => updateFallDetails('lighting', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                  <SelectItem value="Dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Floor Surface</Label>
              <Input
                value={fracture.fallDetails.floorSurface}
                onChange={(e) => updateFallDetails('floorSurface', e.target.value)}
                placeholder="e.g., Tile, Carpet"
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FractureEvent;