import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Vitals {
    temperature: number;
    spo2: bigint;
    heartRate: bigint;
    timestamp: Time;
}
export type Time = bigint;
export interface UserProfile {
    name: string;
    role: string;
}
export interface Patient {
    id: string;
    name: string;
    vitals: Array<Vitals>;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllPatients(): Promise<Array<Patient>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCriticalAlerts(): Promise<Array<Patient>>;
    getLatestVitals(patientId: string): Promise<Vitals>;
    getPatientById(patientId: string): Promise<Patient>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getVitalsInRange(patientId: string, startTime: Time, endTime: Time): Promise<Array<Vitals>>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitVitals(patientId: string, name: string, heartRate: bigint, spo2: bigint, temperature: number): Promise<void>;
}
