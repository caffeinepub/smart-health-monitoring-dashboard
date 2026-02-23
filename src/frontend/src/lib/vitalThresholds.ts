export type VitalStatus = 'normal' | 'warning' | 'critical';

export interface VitalStatusConfig {
  status: VitalStatus;
  label: string;
  textClass: string;
  badgeClass: string;
  borderClass: string;
}

export function getVitalStatus(vitalType: 'heartRate' | 'spo2' | 'temperature', value: number): VitalStatusConfig {
  let status: VitalStatus = 'normal';

  switch (vitalType) {
    case 'heartRate':
      if (value < 50 || value > 120) {
        status = 'critical';
      } else if (value < 60 || value > 100) {
        status = 'warning';
      }
      break;
    case 'spo2':
      if (value < 90) {
        status = 'critical';
      } else if (value < 95) {
        status = 'warning';
      }
      break;
    case 'temperature':
      if (value < 35.5 || value > 38.0) {
        status = 'critical';
      } else if (value < 36.1 || value > 37.2) {
        status = 'warning';
      }
      break;
  }

  const configs: Record<VitalStatus, VitalStatusConfig> = {
    normal: {
      status: 'normal',
      label: 'Normal',
      textClass: 'text-normal-600',
      badgeClass: 'bg-normal-100 text-normal-700',
      borderClass: 'border-normal-300',
    },
    warning: {
      status: 'warning',
      label: 'Warning',
      textClass: 'text-warning-600',
      badgeClass: 'bg-warning-100 text-warning-700',
      borderClass: 'border-warning-300',
    },
    critical: {
      status: 'critical',
      label: 'Critical',
      textClass: 'text-critical-600',
      badgeClass: 'bg-critical-100 text-critical-700',
      borderClass: 'border-critical-300',
    },
  };

  return configs[status];
}
