import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetPatientById } from '../hooks/usePatientDetail';
import VitalChart from '../components/VitalChart';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Heart, Droplet, Thermometer, Clock } from 'lucide-react';
import { getVitalStatus } from '../lib/vitalThresholds';

export default function PatientDetail() {
  const { patientId } = useParams({ from: '/patient/$patientId' });
  const navigate = useNavigate();
  const { data: patient, isLoading } = useGetPatientById(patientId);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-48" />
        <div className="grid md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Patient not found</p>
        <Button onClick={() => navigate({ to: '/dashboard' })} className="mt-4">
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const latestVitals = patient.vitals[patient.vitals.length - 1];
  const heartRateStatus = getVitalStatus('heartRate', Number(latestVitals?.heartRate || 0));
  const spo2Status = getVitalStatus('spo2', Number(latestVitals?.spo2 || 0));
  const tempStatus = getVitalStatus('temperature', latestVitals?.temperature || 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate({ to: '/dashboard' })}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{patient.name}</h1>
            <p className="text-muted-foreground">Patient ID: {patient.id}</p>
          </div>
        </div>
      </div>

      {/* Current Vitals */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Heart Rate */}
        <div className={`bg-card border-2 rounded-xl p-6 ${heartRateStatus.borderClass}`}>
          <div className="flex items-center gap-3 mb-4">
            <img src="/assets/generated/icon-heart.dim_64x64.png" alt="Heart Rate" className="w-12 h-12" />
            <div>
              <p className="text-sm text-muted-foreground">Heart Rate</p>
              <p className={`text-4xl font-bold ${heartRateStatus.textClass}`}>
                {latestVitals ? Number(latestVitals.heartRate) : '--'}
              </p>
              <p className="text-sm text-muted-foreground">BPM</p>
            </div>
          </div>
          <div className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${heartRateStatus.badgeClass}`}>
            {heartRateStatus.label}
          </div>
        </div>

        {/* SPO2 */}
        <div className={`bg-card border-2 rounded-xl p-6 ${spo2Status.borderClass}`}>
          <div className="flex items-center gap-3 mb-4">
            <img src="/assets/generated/icon-spo2.dim_64x64.png" alt="SPO2" className="w-12 h-12" />
            <div>
              <p className="text-sm text-muted-foreground">Blood Oxygen</p>
              <p className={`text-4xl font-bold ${spo2Status.textClass}`}>
                {latestVitals ? Number(latestVitals.spo2) : '--'}
              </p>
              <p className="text-sm text-muted-foreground">%</p>
            </div>
          </div>
          <div className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${spo2Status.badgeClass}`}>
            {spo2Status.label}
          </div>
        </div>

        {/* Temperature */}
        <div className={`bg-card border-2 rounded-xl p-6 ${tempStatus.borderClass}`}>
          <div className="flex items-center gap-3 mb-4">
            <img src="/assets/generated/icon-temp.dim_64x64.png" alt="Temperature" className="w-12 h-12" />
            <div>
              <p className="text-sm text-muted-foreground">Temperature</p>
              <p className={`text-4xl font-bold ${tempStatus.textClass}`}>
                {latestVitals ? latestVitals.temperature.toFixed(1) : '--'}
              </p>
              <p className="text-sm text-muted-foreground">°C</p>
            </div>
          </div>
          <div className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${tempStatus.badgeClass}`}>
            {tempStatus.label}
          </div>
        </div>
      </div>

      {/* Last Updated */}
      {latestVitals && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>Last updated: {new Date(Number(latestVitals.timestamp) / 1000000).toLocaleString()}</span>
        </div>
      )}

      {/* Historical Charts */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-foreground">Vital Trends</h2>
        <div className="grid gap-6">
          <VitalChart patient={patient} vitalType="heartRate" title="Heart Rate (BPM)" color="#10b981" />
          <VitalChart patient={patient} vitalType="spo2" title="Blood Oxygen (%)" color="#3b82f6" />
          <VitalChart patient={patient} vitalType="temperature" title="Temperature (°C)" color="#f59e0b" />
        </div>
      </div>
    </div>
  );
}
