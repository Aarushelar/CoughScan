export type PatientInfo = {
  name: string;
  age: string;
  gender: string;
  symptoms: string[];
  duration: string;
};

export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Otp: { phone: string };
  Home: undefined;
  PatientDetails: undefined;
  Record: { patient: PatientInfo };
  Result: { patient: PatientInfo; audioUri: string };
  Articles: undefined;
  Doctors: undefined;
  Assistant: undefined;
};