import { SignupData } from "@pages/SignupPage";

export function buildUniqueEmail(base = "user"): string {
  const now = Date.now();
  return `${base}.${now}@example.com`;
}

export function buildSignupData(fixture: any): SignupData {
  return {
    password: fixture.password,
    dayOfBirth: fixture.dayOfBirth,
    monthOfBirth: fixture.monthOfBirth,
    yearOfBirth: fixture.yearOfBirth,
    firstName: fixture.firstName,
    lastName: fixture.lastName,
    company: fixture.company,
    address1: fixture.address1,
    address2: fixture.address2,
    country: fixture.country,
    state: fixture.state,
    city: fixture.city,
    zipcode: fixture.zipcode,
    mobileNumber: fixture.mobileNumber,
  };
}