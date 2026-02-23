# Specification

## Summary
**Goal:** Build a smart health monitoring dashboard that receives vital sign data from IoT devices, displays real-time patient status, and alerts caregivers to abnormal readings.

**Planned changes:**
- Create backend data models for patients and vital readings (heart rate, SPO2, temperature)
- Implement API endpoints to receive IoT data and query patient vitals with time-range filtering
- Add alert threshold logic to flag abnormal vitals (heart rate outside 60-100 BPM, SPO2 below 95%, temperature outside 36.1-37.2°C)
- Build main dashboard showing patient list with live vital signs and status indicators (normal/warning/critical)
- Create patient detail view with large numeric displays, color-coded status, and historical trend charts
- Implement real-time polling to auto-refresh dashboard with new readings
- Add alerts panel displaying recent critical readings sorted by timestamp
- Design authentication flow using Internet Identity for doctors and caregivers
- Apply clean, professional medical dashboard design with clinical color palette and readable typography

**User-visible outcome:** Doctors and caregivers can log in to view a real-time dashboard of all patients, see current vital signs with color-coded health status, receive in-app alerts for abnormal readings, and review historical vital trends through interactive charts.
