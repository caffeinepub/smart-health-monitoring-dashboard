import { useCriticalAlerts } from '../hooks/useCriticalAlerts';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, Clock } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

interface CriticalVital {
  type: string;
  value: string;
  icon: string;
}

export default function AlertsPanel() {
  const { data: alerts = [], isLoading } = useCriticalAlerts();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground flex items-center gap-2">
          <AlertCircle className="w-6 h-6 text-critical-600" />
          Critical Alerts
        </h2>
        <Skeleton className="h-32 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground flex items-center gap-2">
        <AlertCircle className="w-6 h-6 text-critical-600" />
        Critical Alerts
      </h2>

      {alerts.length === 0 ? (
        <Card className="p-8 text-center bg-normal-50 border-normal-200">
          <div className="inline-flex p-3 bg-normal-100 rounded-full mb-3">
            <AlertCircle className="w-8 h-8 text-normal-600" />
          </div>
          <p className="text-normal-700 font-medium">All Clear</p>
          <p className="text-sm text-muted-foreground mt-1">No critical alerts at this time</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {alerts.map((patient) => {
            const latestVitals = patient.vitals[patient.vitals.length - 1];
            const heartRate = Number(latestVitals.heartRate);
            const spo2 = Number(latestVitals.spo2);
            const temperature = latestVitals.temperature;

            const criticalVitals: CriticalVital[] = [];
            if (heartRate < 60 || heartRate > 100) {
              criticalVitals.push({ type: 'Heart Rate', value: `${heartRate} BPM`, icon: 'icon-heart' });
            }
            if (spo2 < 95) {
              criticalVitals.push({ type: 'SPO2', value: `${spo2}%`, icon: 'icon-spo2' });
            }
            if (temperature < 36.1 || temperature > 37.2) {
              criticalVitals.push({ type: 'Temperature', value: `${temperature.toFixed(1)}°C`, icon: 'icon-temp' });
            }

            const timestamp = new Date(Number(latestVitals.timestamp) / 1000000);

            return (
              <Card
                key={patient.id}
                className="p-4 bg-critical-50 border-2 border-critical-300 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => navigate({ to: '/patient/$patientId', params: { patientId: patient.id } })}
              >
                <div className="flex items-start gap-3">
                  <img
                    src="/assets/generated/icon-alert.dim_64x64.png"
                    alt="Alert"
                    className="w-10 h-10 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground mb-1">{patient.name}</h3>
                    <div className="space-y-1">
                      {criticalVitals.map((vital, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <span className="text-critical-700 font-medium">{vital.type}:</span>
                          <span className="text-critical-900 font-bold">{vital.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                      <Clock className="w-3 h-3" />
                      <span>{timestamp.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
