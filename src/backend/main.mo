import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the access control state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type
  public type UserProfile = {
    name : Text;
    role : Text; // e.g., "Doctor", "Nurse", "Administrator"
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Health monitoring data types
  type Vitals = {
    heartRate : Nat;
    spo2 : Nat;
    temperature : Float;
    timestamp : Time.Time;
  };

  type Patient = {
    id : Text;
    name : Text;
    vitals : [Vitals];
  };

  module Patient {
    public func compare(a : Patient, b : Patient) : Order.Order {
      Text.compare(a.id, b.id);
    };
  };

  let patients = Map.empty<Text, Patient>();

  // Submit new vital signs reading
  public shared ({ caller }) func submitVitals(patientId : Text, name : Text, heartRate : Nat, spo2 : Nat, temperature : Float) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can submit vitals");
    };

    let newVitals : Vitals = {
      heartRate;
      spo2;
      temperature;
      timestamp = Time.now();
    };

    let patient = switch (patients.get(patientId)) {
      case (null) {
        {
          id = patientId;
          name;
          vitals = [newVitals];
        };
      };
      case (?existingPatient) {
        let updatedVitals = existingPatient.vitals.concat([newVitals]);
        {
          id = existingPatient.id;
          name = existingPatient.name;
          vitals = updatedVitals;
        };
      };
    };

    patients.add(patientId, patient);
  };

  // Get all patients
  public query ({ caller }) func getAllPatients() : async [Patient] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view patients data");
    };
    let patientsIter = patients.values();
    let patientsArray = patientsIter.toArray();
    patientsArray.sort();
  };

  // Get patient by ID
  public query ({ caller }) func getPatientById(patientId : Text) : async Patient {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view patient data");
    };
    switch (patients.get(patientId)) {
      case (null) { Runtime.trap("Patient not found") };
      case (?patient) { patient };
    };
  };

  // Get latest vitals for a patient
  public query ({ caller }) func getLatestVitals(patientId : Text) : async Vitals {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view patient data");
    };
    switch (patients.get(patientId)) {
      case (null) { Runtime.trap("Patient not found") };
      case (?patient) {
        if (patient.vitals.size() == 0) { Runtime.trap("No vitals found for patient") };
        patient.vitals[patient.vitals.size() - 1];
      };
    };
  };

  // Get vitals within a time range
  public query ({ caller }) func getVitalsInRange(patientId : Text, startTime : Time.Time, endTime : Time.Time) : async [Vitals] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view patient data");
    };
    switch (patients.get(patientId)) {
      case (null) { Runtime.trap("Patient not found") };
      case (?patient) {
        let filteredVitals = patient.vitals.filter(
          func(v) {
            v.timestamp >= startTime and v.timestamp <= endTime
          }
        );
        filteredVitals;
      };
    };
  };

  // Get critical alerts for all patients
  public query ({ caller }) func getCriticalAlerts() : async [Patient] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view alerts");
    };
    let criticalPatients = List.empty<Patient>();
    let patientsIterator = patients.entries();

    for ((_, patient) in patientsIterator) {
      let criticalVitals = patient.vitals.filter(
        shouldAlert
      );
      if (criticalVitals.size() > 0) {
        let updatedPatient = {
          id = patient.id;
          name = patient.name;
          vitals = criticalVitals;
        };
        criticalPatients.add(updatedPatient);
      };
    };

    criticalPatients.toArray();
  };

  // Helper function to determine if vitals are critical
  func shouldAlert(vitals : Vitals) : Bool {
    let heartRateAlert = vitals.heartRate < 60 or vitals.heartRate > 100;
    let spo2Alert = vitals.spo2 < 95;
    let tempAlert = vitals.temperature < 36.1 or vitals.temperature > 37.2;
    heartRateAlert or spo2Alert or tempAlert;
  };
};
