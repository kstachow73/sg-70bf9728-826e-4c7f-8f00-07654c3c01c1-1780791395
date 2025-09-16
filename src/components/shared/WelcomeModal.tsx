
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { X } from "lucide-react";
import Image from "next/image";

interface WelcomeModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen: propIsOpen, onClose: propOnClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Check if user has seen the modal before
    const hasSeenModal = localStorage.getItem('ahycc_welcome_modal_seen');
    
    if (!hasSeenModal) {
      // Show modal after a short delay
      setTimeout(() => {
        setIsOpen(true);
      }, 1500);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('ahycc_welcome_modal_seen', 'true');
    if (propOnClose) {
      propOnClose();
    }
  };

  const handleOptionClick = (action: string) => {
    // Track the action
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'welcome_modal_action', {
        action_type: action
      });
    }

    // Handle different actions
    switch (action) {
      case 'verify-insurance':
        window.open('/insurance-verification', '_self');
        break;
      case 'browse-website':
        handleClose();
        break;
      case 'schedule-appointment':
        window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank');
        break;
      case 'contact-us':
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'learn-services':
        window.open('/services', '_self');
        break;
      case 'take-assessment':
        window.open('/mental-health-assessments', '_self');
        break;
      default:
        break;
    }

    if (action !== 'browse-website') {
      handleClose();
    }
  };

  if (!mounted) {
    return null;
  }

  const shouldShow = propIsOpen !== undefined ? propIsOpen : isOpen;

  if (!shouldShow) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <Card className="relative w-full max-w-md mx-auto bg-white shadow-2xl border-0 animate-in zoom-in-95 duration-300">
        <div className="absolute -top-2 -right-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-gray-50"
            onClick={handleClose}
            aria-label="Close welcome modal"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <CardContent className="p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden bg-emerald-50 flex items-center justify-center">
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Welcome to A Healthier You
            </h2>
            <p className="text-sm text-gray-600">
              How can we help you today? Choose an option below to get started.
            </p>
          </div>
          
          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => handleOptionClick('verify-insurance')}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Verify Insurance
            </Button>
            
            <Button
              onClick={() => handleOptionClick('schedule-appointment')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Schedule Appointment
            </Button>
            
            <Button
              onClick={() => handleOptionClick('learn-services')}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              Learn About Services
            </Button>
            
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={() => handleOptionClick('contact-us')}
                variant="outline"
                className="border-emerald-300 text-emerald-700 hover:bg-emerald-50"
              >
                Contact Us
              </Button>
              
              <Button
                onClick={() => handleOptionClick('take-assessment')}
                variant="outline"
                className="border-blue-300 text-blue-700 hover:bg-blue-50"
              >
                Take Assessment
              </Button>
            </div>
            
            <Button
              onClick={() => handleOptionClick('browse-website')}
              variant="ghost"
              className="w-full text-gray-600 hover:text-gray-800"
            >
              Browse Website
            </Button>
          </div>
          
          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              <span className="font-medium">HIPAA Notice:</span> This website is for general information only. 
              For secure communication, please use our patient portal.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WelcomeModal;
