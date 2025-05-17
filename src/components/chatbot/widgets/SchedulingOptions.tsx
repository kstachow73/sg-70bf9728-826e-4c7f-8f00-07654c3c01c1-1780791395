
import React from "react";

const SchedulingOptions = () => {
  return (
    <div className="scheduling-options-container p-3 bg-amber-50 border border-amber-200 rounded-md">
      <p className="font-medium text-gray-800 mb-2">You can schedule an appointment in these ways:</p>
      <ol className="list-decimal pl-5 mb-4 space-y-2 text-gray-700">
        <li>
          <strong>Secure Client Portal (Recommended):</strong> Book directly through our HIPAA-compliant portal at{" "}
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
          {" "}(for general inquiries only, not protected health information)
        </li>
        <li>
          <strong>Contact Form:</strong> Use the contact form on this website for general inquiries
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
      <p className="text-xs text-gray-500 mt-3 text-center">
        Our secure client portal complies with HIPAA privacy regulations
      </p>
    </div>
  );
};

export default SchedulingOptions;
