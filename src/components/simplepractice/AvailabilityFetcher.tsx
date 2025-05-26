
import React, { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TimeSlot {
  id: string;
  date: string;
  time: string;
  duration: number;
  available: boolean;
  serviceType: string;
  provider: string;
}

interface AvailabilityData {
  provider: string;
  serviceType: string;
  nextAvailable: TimeSlot[];
  weeklySlots: TimeSlot[];
  lastUpdated: string;
}

interface AvailabilityFetcherProps {
  serviceType?: string;
  provider?: string;
  onSlotSelect?: (slot: TimeSlot) => void;
  onScheduleRequest?: (slot: TimeSlot) => void;
  maxSlots?: number;
}

export default function AvailabilityFetcher({
  serviceType = "general",
  provider = "kevin-stachowiak",
  onSlotSelect,
  onScheduleRequest,
  maxSlots = 6
}: AvailabilityFetcherProps) {
  const [availability, setAvailability] = useState<AvailabilityData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [lastFetch, setLastFetch] = useState<Date | null>(null);

  const fetchAvailability = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/simplepractice/availability", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          provider,
          serviceType,
          maxSlots
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch availability");
      }

      const data = await response.json();
      setAvailability(data);
      setLastFetch(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
      
      setAvailability(generateMockAvailability());
    } finally {
      setIsLoading(false);
    }
  }, [provider, serviceType, maxSlots]);

  const generateMockAvailability = (): AvailabilityData => {
    const now = new Date();
    const slots: TimeSlot[] = [];
    
    const times = ["9:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
    
    for (let i = 1; i <= 7; i++) {
      const date = new Date(now);
      date.setDate(date.getDate() + i);
      
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        const availableTimes = times.slice(0, Math.floor(Math.random() * 3) + 1);
        
        availableTimes.forEach((time, index) => {
          slots.push({
            id: `slot-${i}-${index}`,
            date: date.toISOString().split('T')[0],
            time,
            duration: 50,
            available: true,
            serviceType,
            provider
          });
        });
      }
    }

    return {
      provider: "Kevin B. Stachowiak, LMSW",
      serviceType,
      nextAvailable: slots.slice(0, 3),
      weeklySlots: slots.slice(0, maxSlots),
      lastUpdated: new Date().toISOString()
    };
  };

  const handleSlotSelect = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    if (onSlotSelect) {
      onSlotSelect(slot);
    }
  };

  const handleScheduleRequest = () => {
    if (selectedSlot && onScheduleRequest) {
      onScheduleRequest(selectedSlot);
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric"
    });
  };

  const getServiceDisplayName = (service: string): string => {
    const serviceNames: Record<string, string> = {
      "anxiety": "Anxiety Treatment",
      "depression": "Depression Therapy",
      "lgbtq": "LGBTQ+ Affirming Care",
      "general": "General Mental Health",
      "couples": "Couples Therapy"
    };
    return serviceNames[service] || service;
  };

  useEffect(() => {
    fetchAvailability();
  }, [fetchAvailability]);

  const shouldRefresh = lastFetch && (Date.now() - lastFetch.getTime()) > 300000;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Available Appointments
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchAvailability}
              disabled={isLoading}
              className={shouldRefresh ? "border-orange-300 text-orange-600" : ""}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
              {shouldRefresh ? "Refresh Needed" : "Refresh"}
            </Button>
          </div>
          {availability && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>{availability.provider}</span>
              <Badge variant="outline">{getServiceDisplayName(availability.serviceType)}</Badge>
            </div>
          )}
        </CardHeader>

        <CardContent>
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
              <div className="flex items-center gap-2 text-red-800">
                <AlertCircle className="h-4 w-4" />
                <span className="font-medium">Unable to fetch live availability</span>
              </div>
              <p className="text-red-700 text-sm mt-1">
                Showing sample availability. Please verify times when booking.
              </p>
            </div>
          )}

          <AnimatePresence>
            {isLoading ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8"
              >
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sage-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Checking Kevin's availability...</p>
              </motion.div>
            ) : availability ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {availability.nextAvailable.length > 0 ? (
                  <>
                    <div className="bg-green-50 border border-green-200 rounded-md p-4">
                      <div className="flex items-center gap-2 text-green-800 mb-2">
                        <CheckCircle className="h-4 w-4" />
                        <span className="font-medium">Next Available Appointments</span>
                      </div>
                      <p className="text-green-700 text-sm">
                        Kevin has {availability.nextAvailable.length} upcoming slots available
                      </p>
                    </div>

                    <div className="grid gap-3">
                      {availability.weeklySlots.map((slot) => (
                        <motion.div
                          key={slot.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-4 border rounded-lg cursor-pointer transition-all ${
                            selectedSlot?.id === slot.id
                              ? "border-sage-500 bg-sage-50"
                              : "border-gray-200 hover:border-sage-300 hover:bg-gray-50"
                          }`}
                          onClick={() => handleSlotSelect(slot)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="text-center">
                                <div className="text-sm font-medium text-gray-900">
                                  {formatDate(slot.date)}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {slot.date}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-gray-400" />
                                <span className="font-medium">{slot.time}</span>
                                <span className="text-sm text-gray-500">
                                  ({slot.duration} min)
                                </span>
                              </div>
                            </div>
                            <Badge 
                              variant={slot.available ? "secondary" : "outline"}
                              className={slot.available ? "bg-green-100 text-green-800" : ""}
                            >
                              {slot.available ? "Available" : "Booked"}
                            </Badge>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {selectedSlot && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-sage-50 border border-sage-200 rounded-lg p-4"
                      >
                        <h4 className="font-medium text-sage-900 mb-2">Selected Appointment</h4>
                        <div className="text-sm text-sage-700 mb-4">
                          <p><strong>Date:</strong> {formatDate(selectedSlot.date)}</p>
                          <p><strong>Time:</strong> {selectedSlot.time}</p>
                          <p><strong>Duration:</strong> {selectedSlot.duration} minutes</p>
                          <p><strong>Service:</strong> {getServiceDisplayName(selectedSlot.serviceType)}</p>
                        </div>
                        <Button
                          onClick={handleScheduleRequest}
                          className="w-full bg-sage-600 hover:bg-sage-700"
                        >
                          Request This Appointment
                        </Button>
                      </motion.div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="font-medium text-gray-900 mb-2">No Available Slots</h3>
                    <p className="text-gray-600 mb-4">
                      Kevin doesn't have any available appointments in the next week.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank")}
                    >
                      View Full Calendar
                    </Button>
                  </div>
                )}

                {availability.lastUpdated && (
                  <p className="text-xs text-gray-500 text-center">
                    Last updated: {new Date(availability.lastUpdated).toLocaleString()}
                  </p>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
