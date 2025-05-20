
import therapistInfo from "@/config/therapistInfo";

/**
 * Utility functions to validate therapist information across the website
 * These functions help prevent accidental inclusion of incorrect therapist data
 */

/**
 * Validates that the therapist name matches the authorized therapist
 * @param name The therapist name to validate
 * @returns True if the name is valid, false otherwise
 */
export function validateTherapistName(name: string): boolean {
  const isValid = name === therapistInfo.name;
  if (!isValid) {
    console.error(`ERROR: Invalid therapist name "${name}" detected. Only "${therapistInfo.name}" should be used.`);
  }
  return isValid;
}

/**
 * Validates that the therapist credentials match the authorized therapist
 * @param credentials The therapist credentials to validate
 * @returns True if the credentials are valid, false otherwise
 */
export function validateTherapistCredentials(credentials: string): boolean {
  const isValid = credentials.includes(therapistInfo.credentials);
  if (!isValid) {
    console.error(`ERROR: Invalid therapist credentials "${credentials}" detected. Only "${therapistInfo.credentials}" should be used.`);
  }
  return isValid;
}

/**
 * Validates that the therapist title matches the authorized therapist
 * @param title The therapist title to validate
 * @returns True if the title is valid, false otherwise
 */
export function validateTherapistTitle(title: string): boolean {
  const isValid = 
    title === therapistInfo.fullTitle || 
    title === therapistInfo.shortTitle;
  
  if (!isValid) {
    console.error(`ERROR: Invalid therapist title "${title}" detected. Only "${therapistInfo.fullTitle}" or "${therapistInfo.shortTitle}" should be used.`);
  }
  return isValid;
}

/**
 * Comprehensive validation of therapist information
 * @param info Object containing therapist information to validate
 * @returns True if all information is valid, false otherwise
 */
export function validateTherapistInfo(info: {
  name?: string;
  credentials?: string;
  title?: string;
}): boolean {
  let isValid = true;
  
  if (info.name && !validateTherapistName(info.name)) {
    isValid = false;
  }
  
  if (info.credentials && !validateTherapistCredentials(info.credentials)) {
    isValid = false;
  }
  
  if (info.title && !validateTherapistTitle(info.title)) {
    isValid = false;
  }
  
  return isValid;
}

/**
 * Get the full therapist display name with credentials
 * @returns Formatted therapist name with credentials
 */
export function getTherapistDisplayName(): string {
  return `${therapistInfo.name}, ${therapistInfo.credentials}`;
}

/**
 * Get the therapist's full professional title
 * @returns Formatted professional title
 */
export function getTherapistTitle(): string {
  return therapistInfo.fullTitle;
}

export default {
  validateTherapistName,
  validateTherapistCredentials,
  validateTherapistTitle,
  validateTherapistInfo,
  getTherapistDisplayName,
  getTherapistTitle
};
