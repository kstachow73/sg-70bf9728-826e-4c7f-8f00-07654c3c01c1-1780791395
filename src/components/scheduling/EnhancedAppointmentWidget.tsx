
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, Phone, Mail, CheckCircle } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface AppointmentData {
  service: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
}

interface EnhancedAppointmentWidgetProps {
  onAppointmentBooked?: (data: AppointmentData) => void;
  availableServices?: string[];
  availableTimes?: string[];
}

const DEFAULT_SERVICES = [
  'Initial Consultation',
  'Individual Therapy',
  'Depression Treatment',
  'Anxiety Treatment',
  'LGBTQ+ Affirming Care',
  'Telehealth Session'
];

const DEFAULT_TIMES = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
];

export default function EnhancedAppointmentWidget({
  onAppointmentBooked,
  availableServices = DEFAULT_SERVICES,
  availableTimes = DEFAULT_TIMES
}: EnhancedAppointmentWidgetProps) {
  const [step, setStep] = useState(1);
  const [appointmentData, setAppointmentData] = useState<Partial<AppointmentData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateAppointmentData = useCallback((field: keyof AppointmentData, value: string) => {
    setAppointmentData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleServiceSelect = useCallback((service: string) => {
    updateAppointmentData('service', service);
    setStep(2);
    
    // Track service selection
    trackEvent('appointment_service_selected', {
      service: service,
      step: 1
    });
  }, [updateAppointmentData]);

  const handleDateSelect = useCallback((date: string) => {
    updateAppointmentData('date', date);
    setStep(3);
    
    // Track date selection
    trackEvent('appointment_date_selected', {
      date: date,
      step: 2
    });
  }, [updateAppointmentData]);

  const handleTimeSelect = useCallback((time: string) => {
    updateAppointmentData('time', time);
    setStep(4);
    
    // Track time selection
    trackEvent('appointment_time_selected', {
      time: time,
      step: 3
    });
  }, [updateAppointmentData]);

  const handleSubmit = useCallback(async () => {
    if (!appointmentData.name || !appointmentData.email || !appointmentData.phone) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const completeData = appointmentData as AppointmentData;
      onAppointmentBooked?.(completeData);
      
      // Track successful booking
      trackEvent('appointment_booked', {
        service: completeData.service,
        date: completeData.date,
        time: completeData.time
      });
      
      setIsSuccess(true);
      setStep(5);
    } catch (error) {
      console.error('Failed to book appointment:', error);
      
      // Track booking error
      trackEvent('appointment_booking_error', {
        error: 'booking_failed'
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [appointmentData, onAppointmentBooked]);

  const resetWidget = useCallback(() => {
    setStep(1);
    setAppointmentData({});
    setIsSuccess(false);
    setIsSubmitting(false);
  }, []);

  // Generate available dates (next 30 days, excluding weekends)
  const getAvailableDates = useCallback(() => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Skip weekends
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push(date.toISOString().split('T')[0]);
      }
    }
    
    return dates;
  }, []);

  const formatDate = useCallback((dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }, []);

  if (isSuccess) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="p-6 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Appointment Requested!</h3>
          <p className="text-gray-600 mb-4">
            Thank you for your appointment request. We'll contact you within 24 hours to confirm your appointment.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4 text-left">
            <p><strong>Service:</strong> {appointmentData.service}</p>
            <p><strong>Date:</strong> {appointmentData.date && formatDate(appointmentData.date)}</p>
            <p><strong>Time:</strong> {appointmentData.time}</p>
            <p><strong>Contact:</strong> {appointmentData.email}</p>
          </div>
          <Button onClick={resetWidget} variant="outline" className="w-full">
            Book Another Appointment
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Book an Appointment
        </CardTitle>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map((stepNumber) => (
            <div
              key={stepNumber}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                step >= stepNumber
                  ? 'bg-sage-600 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {stepNumber}
            </div>
          ))}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {step === 1 && (
          <div>
            <h3 className="font-medium mb-3">Select a Service</h3>
            <div className="grid gap-2">
              {availableServices.map((service) => (
                <Button
                  key={service}
                  variant="outline"
                  className="justify-start h-auto p-3"
                  onClick={() => handleServiceSelect(service)}
                >
                  <div className="text-left">
                    <div className="font-medium">{service}</div>
                    <div className="text-sm text-gray-500">50 minutes</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="font-medium mb-3">Select a Date</h3>
            <div className="grid gap-2">
              {getAvailableDates().slice(0, 7).map((date) => (
                <Button
                  key={date}
                  variant="outline"
                  className="justify-start"
                  onClick={() => handleDateSelect(date)}
                >
                  {formatDate(date)}
                </Button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="font-medium mb-3">Select a Time</h3>
            <div className="grid grid-cols-2 gap-2">
              {availableTimes.map((time) => (
                <Button
                  key={time}
                  variant="outline"
                  className="justify-center"
                  onClick={() => handleTimeSelect(time)}
                >
                  <Clock className="h-4 w-4 mr-2" />
                  {time}
                </Button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h3 className="font-medium">Contact Information</h3>
            
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm">
                <strong>Service:</strong> {appointmentData.service}
              </p>
              <p className="text-sm">
                <strong>Date:</strong> {appointmentData.date && formatDate(appointmentData.date)}
              </p>
              <p className="text-sm">
                <strong>Time:</strong> {appointmentData.time}
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <Input
                  placeholder="Enter your full name"
                  value={appointmentData.name || ''}
                  onChange={(e) => updateAppointmentData('name', e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={appointmentData.email || ''}
                  onChange={(e) => updateAppointmentData('email', e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Phone</label>
                <Input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={appointmentData.phone || ''}
                  onChange={(e) => updateAppointmentData('phone', e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Notes (Optional)</label>
                <Input
                  placeholder="Any additional information"
                  value={appointmentData.notes || ''}
                  onChange={(e) => updateAppointmentData('notes', e.target.value)}
                />
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!appointmentData.name || !appointmentData.email || !appointmentData.phone || isSubmitting}
              className="w-full"
            >
              {isSubmitting ? 'Booking...' : 'Book Appointment'}
            </Button>
          </div>
        )}

        {step > 1 && (
          <Button
            variant="ghost"
            onClick={() => setStep(step - 1)}
            className="w-full"
          >
            Back
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
