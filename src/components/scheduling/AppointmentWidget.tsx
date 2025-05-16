
import React from "react";

export default function AppointmentWidget() {
  return (
    <div className="appointment-widget">
      <div className="spwidget-button-wrapper">
        <a 
          href="https://ahealthieryoucounselingcenter.clientsecure.me" 
          className="spwidget-button" 
          data-spwidget-scope-id="9bb985bb-a08c-43be-b5a4-a41178fea910" 
          data-spwidget-scope-uri="ahealthieryoucounselingcenter" 
          data-spwidget-application-id="7c72cb9f9a9b913654bb89d6c7b4e71a77911b30192051da35384b4d0c6d505b" 
          data-spwidget-scope-global 
          data-spwidget-autobind
        >
          Request Appointment
        </a>
      </div>
      
      {/* Add the script tag via useEffect in a client component */}
      <style jsx>{`
        .spwidget-button-wrapper {
          text-align: center;
        }
        .spwidget-button {
          display: inline-block;
          padding: 10px 20px;
          color: #fff !important;
          background: #de6a26;
          border: 0;
          border-radius: 4px;
          font-size: 16px;
          font-weight: 600;
          text-decoration: none;
          min-width: 180px;
          text-align: center;
        }
        .spwidget-button:hover {
          background: #d15913;
        }
        .spwidget-button:active {
          color: rgba(255, 255, 255, .75) !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, .15) inset;
        }
      `}</style>
    </div>
  );
}
