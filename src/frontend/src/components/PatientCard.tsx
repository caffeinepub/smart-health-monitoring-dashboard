import { useNavigate } from '@tanstack/react-router';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, ChevronRight } from 'lucide-react';
import { getVitalStatus } from '../lib/vitalThresholds';
import type { Patient } from '../backend';

interface PatientCardProps {
  patient: Patient;
}

export default function PatientCard({ patient }: PatientCardProps) {
  const navigate = useNavigate();
  const latestVitals = patient.vitals[patient.vitals.length - 1];

  if (!latestVitals) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{patient.name}</h3>
            <p className="text-sm text-muted-foreground">No vitals recorded</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate({ to: '/patient/$patientId', params: { patientId: patient.id } })}
          >
            View Details
          </Button>
        </div>
      </Card>
    );
  }

  const heartRate = Number(latestVitals.heartRate);
  const spo2 = Number(latestVitals.spo2);
  const temperature = latestVitals.temperature;

  const heartRateStatus = getVitalStatus('heartRate', heartRate);
  const spo2Status = getVitalStatus('spo2', spo2);
  const tempStatus = getVitalStatus('temperature', temperature);

  // Overall status is the worst of all vitals
  const overallStatus =
    heartRateStatus.status === 'critical' || spo2Status.status === 'critical' || tempStatus.status === 'critical'
      ? 'critical'
      : heartRateStatus.status === 'warning' || spo2Status.status === 'warning' || tempStatus.status === 'warning'
        ? 'warning'
        : 'normal';

  const statusConfig = {
    normal: { bg: 'bg-normal-50', border: 'border-normal-200', badge: 'bg-normal-100 text-normal-700' },
    warning: { bg: 'bg-warning-50', border: 'border-warning-200', badge: 'bg-warning-100 text-warning-700' },
    critical: { bg: 'bg-critical-50', border: 'border-critical-200', badge: 'bg-critical-100 text-critical-700' },
  };

  const config = statusConfig[overallStatus];
  const timestamp = new Date(Number(latestVitals.timestamp) / 1000000);
  const timeAgo = getTimeAgo(timestamp);

  return (
    <Card className={`p-6 border-2 ${config.border} ${config.bg} hover:shadow-lg transition-shadow cursor-pointer`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-1">{patient.name}</h3>
          <p className="text-sm text-muted-foreground">ID: {patient.id}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${config.badge}`}>
          {overallStatus.toUpperCase()}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Heart Rate */}
        <div className="text-center">
          <img src="/assets/generated/icon-heart.dim_64x64.png" alt="Heart" className="w-8 h-8 mx-auto mb-2" />
          <p className={`text-2xl font-bold ${heartRateStatus.textClass}`}>{heartRate}</p>
          <p className="text-xs text-muted-foreground">BPM</p>
        </div>

        {/* SPO2 */}
        <div className="text-center">
          <img src="/assets/generated/icon-spo2.dim_64x64.png" alt="SPO2" className="w-8 h-8 mx-auto mb-2" />
          <p className={`text-2xl font-bold ${spo2Status.textClass}`}>{spo2}</p>
          <p className="text-xs text-muted-foreground">%</p>
        </div>

        {/* Temperature */}
        <div className="text-center">
          <img src="/assets/generated/icon-temp.dim_64x64.png" alt="Temp" className="w-8 h-8 mx-auto mb-2" />
          <p className={`text-2xl font-bold ${tempStatus.textClass}`}>{temperature.toFixed(1)}</p>
          <p className="text-xs text-muted-foreground">°C</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{timeAgo}</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: '/patient/$patientId', params: { patientId: patient.id } })}
          className="gap-1"
        >
          View Details
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
}

function getTimeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
