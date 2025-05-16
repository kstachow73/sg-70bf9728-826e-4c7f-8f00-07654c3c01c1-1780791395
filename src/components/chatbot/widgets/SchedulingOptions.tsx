
import React from "react";
import { Button } from "@/components/ui/button";

const SchedulingOptions = () => {
  return (
    <div className="scheduling-options-container p-2">
      <ol className="list-decimal pl-5 mb-4 space-y-2 text-gray-700">
        <li>
          <strong>Online:</strong> Book directly through our secure client portal at{" "}
          <a 
            href="https://ahealthieryoucounselingcenter.clientsecure.me" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-amber-600 hover:text-amber-700 underline"
          >
            ahealthieryoucounselingcenter.clientsecure.me
          </a>
        </li>
        <li>
          <strong>Phone:</strong> Call our office at (866) 227-2708 or (810) 207-5384
        </li>
        <li>
          <strong>Email:</strong> Send a message to{" "}
          <a 
            href="mailto:help@ahycc.com" 
            className="text-amber-600 hover:text-amber-700 underline"
          >
            help@ahycc.com
          </a>
        </li>
        <li>
          <strong>Contact Form:</strong> Use the contact form on this website
        </li>
      </ol>
      <div className="mt-4 flex justify-center">
        <a 
          href="https://ahealthieryoucounselingcenter.clientsecure.me" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block px-4 py-2 bg-amber-600 text-white font-medium rounded-md hover:bg-amber-700 transition-colors"
        >
          Schedule Now
        </a>
      </div>
    </div>
  );
};

export default SchedulingOptions;
