import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { FlaskConical, AlertTriangle } from 'lucide-react';

const Investigations = ({ patientData, setPatientData }) => {
  const updateBiochemistry = (param, timepoint, value) => {
    setPatientData({
      ...patientData,
      investigations: {
        ...patientData.investigations,
        biochemistry: {
          ...patientData.investigations.biochemistry,
          [param]: {
            ...patientData.investigations.biochemistry[param],
            [timepoint]: parseFloat(value) || 0
          }
        }
      }
    });
  };

  const updateHRpQCT = (param, timepoint, value) => {
    setPatientData({
      ...patientData,
      investigations: {
        ...patientData.investigations,
        hrpqct: {
          ...patientData.investigations.hrpqct,
          [param]: {
            ...patientData.investigations.hrpqct[param],
            [timepoint]: parseFloat(value) || 0
          }
        }
      }
    });
  };

  const checkOutOfRange = (value, refRange) => {
    if (!refRange || !value) return false;
    const [min, max] = refRange.split('-').map(v => parseFloat(v));
    return value < min || value > max;
  };

  const bio = patientData.investigations.biochemistry;
  const hrpqct = patientData.investigations.hrpqct;

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-sm bg-white/90 border-slate-200/50 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
            <FlaskConical className="w-6 h-6 text-teal-600" />
            Laboratory Investigations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="biochemistry" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-slate-100 rounded-lg p-1">
              <TabsTrigger value="biochemistry" className="rounded-md data-[state=active]:bg-white data-[state=active]:text-teal-600 data-[state=active]:shadow-sm transition-all duration-300">
                Biochemistry
              </TabsTrigger>
              <TabsTrigger value="hrpqct" className="rounded-md data-[state=active]:bg-white data-[state=active]:text-teal-600 data-[state=active]:shadow-sm transition-all duration-300">
                HR-pQCT
              </TabsTrigger>
            </TabsList>

            <TabsContent value="biochemistry" className="mt-6">
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50">
                      <TableHead className="font-semibold text-slate-700">Parameter</TableHead>
                      <TableHead className="font-semibold text-slate-700">Baseline</TableHead>
                      <TableHead className="font-semibold text-slate-700">3 Months</TableHead>
                      <TableHead className="font-semibold text-slate-700">6 Months</TableHead>
                      <TableHead className="font-semibold text-slate-700">12 Months</TableHead>
                      <TableHead className="font-semibold text-slate-700">Ref Range</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {/* Calcium */}
                    <TableRow className="hover:bg-slate-50 transition-colors">
                      <TableCell className="font-medium text-slate-800">Calcium (mg/dL)</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            step="0.1"
                            value={bio.calcium.baseline}
                            onChange={(e) => updateBiochemistry('calcium', 'baseline', e.target.value)}
                            className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                          />
                          {checkOutOfRange(bio.calcium.baseline, bio.calcium.refRange) && (
                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            step="0.1"
                            value={bio.calcium.month3}
                            onChange={(e) => updateBiochemistry('calcium', 'month3', e.target.value)}
                            className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                          />
                          {checkOutOfRange(bio.calcium.month3, bio.calcium.refRange) && (
                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.calcium.month6}
                          onChange={(e) => updateBiochemistry('calcium', 'month6', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.calcium.month12}
                          onChange={(e) => updateBiochemistry('calcium', 'month12', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell className="text-slate-600 font-mono text-sm">{bio.calcium.refRange}</TableCell>
                    </TableRow>

                    {/* Vitamin D */}
                    <TableRow className="hover:bg-slate-50 transition-colors">
                      <TableCell className="font-medium text-slate-800">Vitamin D (ng/mL)</TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.vitD.baseline}
                          onChange={(e) => updateBiochemistry('vitD', 'baseline', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.vitD.month3}
                          onChange={(e) => updateBiochemistry('vitD', 'month3', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.vitD.month6}
                          onChange={(e) => updateBiochemistry('vitD', 'month6', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.vitD.month12}
                          onChange={(e) => updateBiochemistry('vitD', 'month12', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell className="text-slate-600 font-mono text-sm">{bio.vitD.refRange}</TableCell>
                    </TableRow>

                    {/* Phosphorus */}
                    <TableRow className="hover:bg-slate-50 transition-colors">
                      <TableCell className="font-medium text-slate-800">Phosphorus (mg/dL)</TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.phosphorus.baseline}
                          onChange={(e) => updateBiochemistry('phosphorus', 'baseline', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.phosphorus.month3}
                          onChange={(e) => updateBiochemistry('phosphorus', 'month3', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.phosphorus.month6}
                          onChange={(e) => updateBiochemistry('phosphorus', 'month6', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={bio.phosphorus.month12}
                          onChange={(e) => updateBiochemistry('phosphorus', 'month12', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell className="text-slate-600 font-mono text-sm">{bio.phosphorus.refRange}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="hrpqct" className="mt-6">
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50">
                      <TableHead className="font-semibold text-slate-700">Parameter</TableHead>
                      <TableHead className="font-semibold text-slate-700">Baseline</TableHead>
                      <TableHead className="font-semibold text-slate-700">3 Months</TableHead>
                      <TableHead className="font-semibold text-slate-700">6 Months</TableHead>
                      <TableHead className="font-semibold text-slate-700">12 Months</TableHead>
                      <TableHead className="font-semibold text-slate-700">Ref Range</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {/* Tt.vBMD */}
                    <TableRow className="hover:bg-slate-50 transition-colors">
                      <TableCell className="font-medium text-slate-800">Tt.vBMD (mg HA/cm³)</TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={hrpqct.ttvBMD.baseline}
                          onChange={(e) => updateHRpQCT('ttvBMD', 'baseline', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={hrpqct.ttvBMD.month3}
                          onChange={(e) => updateHRpQCT('ttvBMD', 'month3', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={hrpqct.ttvBMD.month6}
                          onChange={(e) => updateHRpQCT('ttvBMD', 'month6', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={hrpqct.ttvBMD.month12}
                          onChange={(e) => updateHRpQCT('ttvBMD', 'month12', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell className="text-slate-600 font-mono text-sm">{hrpqct.ttvBMD.refRange}</TableCell>
                    </TableRow>

                    {/* Tb.N */}
                    <TableRow className="hover:bg-slate-50 transition-colors">
                      <TableCell className="font-medium text-slate-800">Tb.N (1/mm)</TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={hrpqct.tbN.baseline}
                          onChange={(e) => updateHRpQCT('tbN', 'baseline', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={hrpqct.tbN.month3}
                          onChange={(e) => updateHRpQCT('tbN', 'month3', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={hrpqct.tbN.month6}
                          onChange={(e) => updateHRpQCT('tbN', 'month6', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.1"
                          value={hrpqct.tbN.month12}
                          onChange={(e) => updateHRpQCT('tbN', 'month12', e.target.value)}
                          className="w-24 border-slate-300 focus:border-teal-500 rounded-lg"
                        />
                      </TableCell>
                      <TableCell className="text-slate-600 font-mono text-sm">{hrpqct.tbN.refRange}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Investigations;
