import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { User } from 'lucide-react';

const PatientProfile = ({ patientData, setPatientData, maskPII }) => {
  const updateProfile = (field, value) => {
    setPatientData({
      ...patientData,
      profile: { ...patientData.profile, [field]: value }
    });
  };

  const maskText = (text) => maskPII ? '••••••••' : text;

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
            <User className="w-6 h-6 text-teal-600" />
            Patient Demographics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Full Name</Label>
              <Input
                value={patientData.profile.name}
                onChange={(e) => updateProfile('name', e.target.value)}
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Patient ID</Label>
              <Input
                value={patientData.id}
                disabled
                className="border-slate-300 bg-slate-50 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Age</Label>
              <Input
                type="number"
                value={patientData.profile.age}
                onChange={(e) => updateProfile('age', parseInt(e.target.value))}
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Sex</Label>
              <Select value={patientData.profile.sex} onValueChange={(value) => updateProfile('sex', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Marital Status</Label>
              <Select value={patientData.profile.maritalStatus} onValueChange={(value) => updateProfile('maritalStatus', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Single">Single</SelectItem>
                  <SelectItem value="Married">Married</SelectItem>
                  <SelectItem value="Divorced">Divorced</SelectItem>
                  <SelectItem value="Widowed">Widowed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Handedness</Label>
              <Select value={patientData.profile.handedness} onValueChange={(value) => updateProfile('handedness', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Right">Right</SelectItem>
                  <SelectItem value="Left">Left</SelectItem>
                  <SelectItem value="Ambidextrous">Ambidextrous</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-xl text-slate-800">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Address</Label>
              <Input
                value={maskText(patientData.profile.address)}
                onChange={(e) => updateProfile('address', e.target.value)}
                disabled={maskPII}
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Mobile</Label>
              <Input
                value={maskText(patientData.profile.mobile)}
                onChange={(e) => updateProfile('mobile', e.target.value)}
                disabled={maskPII}
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">WhatsApp</Label>
              <Input
                value={maskText(patientData.profile.whatsapp)}
                onChange={(e) => updateProfile('whatsapp', e.target.value)}
                disabled={maskPII}
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Email</Label>
              <Input
                type="email"
                value={maskText(patientData.profile.email)}
                onChange={(e) => updateProfile('email', e.target.value)}
                disabled={maskPII}
                className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-xl text-slate-800">Social Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Education Level</Label>
              <Select value={patientData.profile.education} onValueChange={(value) => updateProfile('education', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Primary">Primary</SelectItem>
                  <SelectItem value="Secondary">Secondary</SelectItem>
                  <SelectItem value="Graduate">Graduate</SelectItem>
                  <SelectItem value="Post-Graduate">Post-Graduate</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Family Type</Label>
              <Select value={patientData.profile.familyType} onValueChange={(value) => updateProfile('familyType', value)}>
                <SelectTrigger className="border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Nuclear">Nuclear</SelectItem>
                  <SelectItem value="Joint">Joint</SelectItem>
                  <SelectItem value="Extended">Extended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientProfile;
