import { useGetAllPatients } from '../hooks/usePatients';
import { useCriticalAlerts } from '../hooks/useCriticalAlerts';
import PatientCard from '../components/PatientCard';
import AlertsPanel from '../components/AlertsPanel';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, Users } from 'lucide-react';

export default function Dashboard() {
  const { data: patients = [], isLoading } = useGetAllPatients();
  const { data: alerts = [] } = useCriticalAlerts();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-medical-100 rounded-lg">
              <Users className="w-6 h-6 text-medical-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Patients</p>
              <p className="text-3xl font-bold text-foreground">{patients.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-critical-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-critical-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Critical Alerts</p>
              <p className="text-3xl font-bold text-critical-600">{alerts.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-normal-100 rounded-lg">
              <Users className="w-6 h-6 text-normal-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Normal Status</p>
              <p className="text-3xl font-bold text-normal-600">{patients.length - alerts.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Patients List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl font-semibold text-foreground flex items-center gap-2">
            <Users className="w-6 h-6" />
            All Patients
          </h2>
          {patients.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-12 text-center">
              <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No patients registered yet</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {patients.map((patient) => (
                <PatientCard key={patient.id} patient={patient} />
              ))}
            </div>
          )}
        </div>

        {/* Alerts Panel */}
        <div className="lg:col-span-1">
          <AlertsPanel />
        </div>
      </div>
    </div>
  );
}
