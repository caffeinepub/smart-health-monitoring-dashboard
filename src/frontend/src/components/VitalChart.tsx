import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Card } from '@/components/ui/card';
import type { Patient } from '../backend';

interface VitalChartProps {
  patient: Patient;
  vitalType: 'heartRate' | 'spo2' | 'temperature';
  title: string;
  color: string;
}

export default function VitalChart({ patient, vitalType, title, color }: VitalChartProps) {
  const data = patient.vitals.map((vital) => ({
    timestamp: new Date(Number(vital.timestamp) / 1000000).toLocaleTimeString(),
    value:
      vitalType === 'heartRate'
        ? Number(vital.heartRate)
        : vitalType === 'spo2'
          ? Number(vital.spo2)
          : vital.temperature,
  }));

  // Define threshold lines
  const thresholds = {
    heartRate: { min: 60, max: 100 },
    spo2: { min: 95, max: 100 },
    temperature: { min: 36.1, max: 37.2 },
  };

  const threshold = thresholds[vitalType];

  if (data.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <p className="text-muted-foreground text-center py-8">No data available</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
          <XAxis dataKey="timestamp" stroke="oklch(var(--muted-foreground))" fontSize={12} />
          <YAxis stroke="oklch(var(--muted-foreground))" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'oklch(var(--card))',
              border: '1px solid oklch(var(--border))',
              borderRadius: '8px',
            }}
          />
          <ReferenceLine y={threshold.min} stroke="#f59e0b" strokeDasharray="3 3" label="Min" />
          <ReferenceLine y={threshold.max} stroke="#f59e0b" strokeDasharray="3 3" label="Max" />
          <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={{ fill: color, r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
