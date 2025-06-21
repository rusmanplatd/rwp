import { useState } from 'react';
import { trackFormSubmit, trackFormError } from '../lib/analytics';

interface UseAnalyticsFormOptions {
  formName: string;
  trackErrors?: boolean;
}

/**
 * Hook for tracking form submissions and errors with analytics
 * 
 * @param options Form tracking options
 * @returns Form tracking handlers
 */
export function useAnalyticsForm({ formName, trackErrors = true }: UseAnalyticsFormOptions) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  
  /**
   * Track a successful form submission
   * @param additionalData Additional data to track with the submission
   */
  const trackSuccess = (additionalData?: Record<string, unknown>) => {
    setIsSubmitting(false);
    setHasSubmitted(true);
    trackFormSubmit(formName, true, additionalData);
  };
  
  /**
   * Track a failed form submission
   * @param errorMessage Error message
   * @param additionalData Additional data to track with the failure
   */
  const trackFailure = (errorMessage: string, additionalData?: Record<string, unknown>) => {
    setIsSubmitting(false);
    setHasSubmitted(true);
    trackFormSubmit(formName, false, {
      error_message: errorMessage,
      ...additionalData,
    });
  };
  
  /**
   * Track a field-specific form error
   * @param fieldName Name of the field with the error
   * @param errorMessage Error message
   */
  const trackFieldError = (fieldName: string, errorMessage: string) => {
    if (trackErrors) {
      trackFormError(formName, fieldName, errorMessage);
    }
  };
  
  /**
   * Start tracking a form submission
   */
  const startSubmission = () => {
    setIsSubmitting(true);
  };
  
  return {
    isSubmitting,
    hasSubmitted,
    startSubmission,
    trackSuccess,
    trackFailure,
    trackFieldError,
  };
} 