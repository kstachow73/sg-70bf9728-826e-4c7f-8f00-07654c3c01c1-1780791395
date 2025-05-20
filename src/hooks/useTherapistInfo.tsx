
import { useCallback } from "react";
import therapistInfo from "@/config/therapistInfo";
import { validateTherapistInfo } from "@/utils/therapistValidation";

/**
 * Custom hook to access therapist information throughout the application
 * This ensures consistent usage of therapist details across all components
 */
export function useTherapistInfo() {
  // Get the full therapist name with credentials
  const getFullName = useCallback(() => {
    return `${therapistInfo.name}, ${therapistInfo.credentials}`;
  }, []);
  
  // Get the therapist's professional title
  const getTitle = useCallback(() => {
    return therapistInfo.fullTitle;
  }, []);
  
  // Get the therapist's contact information
  const getContactInfo = useCallback(() => {
    return {
      email: therapistInfo.email,
      phone: therapistInfo.phone,
      address: therapistInfo.practiceAddress
    };
  }, []);
  
  // Get the therapist's practice information
  const getPracticeInfo = useCallback(() => {
    return {
      name: therapistInfo.practiceName,
      address: therapistInfo.practiceAddress,
      hours: therapistInfo.officeHours
    };
  }, []);
  
  // Get the therapist's specialties
  const getSpecialties = useCallback(() => {
    return therapistInfo.specialties;
  }, []);
  
  // Get the therapist's approaches
  const getApproaches = useCallback(() => {
    return therapistInfo.approaches;
  }, []);
  
  // Get the therapist's education and credentials
  const getEducation = useCallback(() => {
    return therapistInfo.education;
  }, []);
  
  // Get the therapist's profile URLs
  const getProfiles = useCallback(() => {
    return therapistInfo.profiles;
  }, []);
  
  // Validate therapist information to prevent errors
  const validateInfo = useCallback((info: {
    name?: string;
    credentials?: string;
    title?: string;
  }) => {
    return validateTherapistInfo(info);
  }, []);
  
  return {
    getFullName,
    getTitle,
    getContactInfo,
    getPracticeInfo,
    getSpecialties,
    getApproaches,
    getEducation,
    getProfiles,
    validateInfo,
    // Direct access to the raw data
    info: therapistInfo
  };
}

export default useTherapistInfo;
