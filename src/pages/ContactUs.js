import React from "react";
import LegalLayout from "../components/LegalLayout";
import { COMPANY } from "../data";

export default function ContactUs() {
  return (
    <LegalLayout
      title="Contact Us"
      subtitle="Reach Suite-X for support, refunds, cancellations or general enquiries."
    >
      <p>
        For refund, cancellation, payment-related assistance or any other enquiry, please
        contact us using the details below.
      </p>

      <div className="legal__contact-card">
        <div className="legal__contact-row">
          <span className="legal__contact-label">Company</span>
          <span>{COMPANY.name}</span>
        </div>
        <div className="legal__contact-row">
          <span className="legal__contact-label">Email</span>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </div>
        <div className="legal__contact-row">
          <span className="legal__contact-label">Contact No</span>
          <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>{COMPANY.phone}</a>
        </div>
        <div className="legal__contact-row">
          <span className="legal__contact-label">Address</span>
          <span>{COMPANY.address}</span>
        </div>
      </div>
    </LegalLayout>
  );
}
