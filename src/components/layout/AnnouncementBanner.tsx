import React, { useState, useEffect } from 'react';
import { X, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AnnouncementBannerProps {
  message?: string;
  actionText?: string;
  onAction?: () => void;
  dismissible?: boolean;
  backgroundColor?: string;
  textColor?: string;
}

export default function AnnouncementBanner({
  message = "New clients welcome! Schedule your consultation today.",
  actionText = "Schedule Now",
  onAction,
  dismissible = true,
  backgroundColor = "bg-sage-600",
  textColor = "text-white"
}: AnnouncementBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Check if user has dismissed this banner before
    if (typeof window !== 'undefined') {
      const dismissed = localStorage.getItem('announcement-banner-dismissed');
      if (dismissed === 'true') {
        setIsVisible(false);
      }
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    if (dismissible && typeof window !== 'undefined') {
      localStorage.setItem('announcement-banner-dismissed', 'true');
    }
  };

  const handleAction = () => {
    if (onAction) {
      onAction();
    } else {
      // Default action: open scheduling link
      if (typeof window !== 'undefined') {
        window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank', 'noopener,noreferrer');
      }
    }
  };

  // Don't render on server or if not visible
  if (!isMounted || !isVisible) {
    return null;
  }

  return (
    <div 
      className={`announcement-banner fixed top-0 left-0 right-0 z-50 ${backgroundColor} ${textColor} py-3 px-4`}
      style={{ height: '120px' }}
      role="banner"
      aria-label="Announcement banner"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-full">
        <div className="flex items-center space-x-4 flex-1">
          {/* Logo/Icon */}
          <div className="hidden sm:block">
            <Calendar className="h-8 w-8 opacity-90" />
          </div>
          
          {/* Message */}
          <div className="flex-1 text-center sm:text-left">
            <p className="font-medium text-lg mb-2">{message}</p>
            <p className="text-sm opacity-90">
              Call <span className="font-semibold">(866) 227-2708</span> or click below to book online
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <a 
            href="tel:8662272708"
            className="hidden md:flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-md transition-colors font-medium"
          >
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>
          
          <Button
            onClick={handleAction}
            variant="secondary"
            size="sm"
            className="bg-white text-sage-800 hover:bg-gray-100 font-semibold px-6"
          >
            {actionText}
          </Button>

          {dismissible && (
            <button
              onClick={handleDismiss}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-md transition-colors ml-2"
              aria-label="Dismiss announcement"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}