import React from "react";
import LegalLayout from "../components/LegalLayout";
import { COMPANY } from "../data";

export default function TermsAndConditions() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      subtitle="Please read these terms carefully before using Suite-X services."
    >
      <h2>1. Introduction</h2>
      <p>
        Welcome to Suite-X (&quot;Website&quot;, &quot;Platform&quot;, &quot;we&quot;,
        &quot;our&quot; or &quot;us&quot;), operated by {COMPANY.name}. Suite-X provides
        subscription-based digital utility services designed to enhance online security,
        privacy and internet connectivity.
      </p>
      <p>
        By accessing our website, registering an account, purchasing a subscription or
        using any of our services, you agree to these Terms and Conditions. Please read
        them carefully before proceeding.
      </p>
      <p>
        If you do not agree with these terms, please discontinue using our website and
        services.
      </p>

      <h2>2. Our Services</h2>
      <p>Suite-X currently provides the following subscription-based digital services:</p>

      <h3>A. VPN Service</h3>
      <p>
        Our VPN service is designed to provide users with a more private and secure
        internet connection by routing internet traffic through supported VPN
        infrastructure.
      </p>
      <p>
        The service may help protect data during internet usage and provide additional
        privacy when accessing online networks.
      </p>

      <h3>B. Antivirus Service</h3>
      <p>
        Our Antivirus service provides software-based protection for supported Windows
        and Mac devices. Its features may include:
      </p>
      <ul>
        <li>Real-time security monitoring.</li>
        <li>Malware and threat detection.</li>
        <li>Scheduled system scans.</li>
        <li>Detection and protection against potentially harmful files.</li>
        <li>Multi-device management, depending on the selected subscription plan.</li>
      </ul>
      <p>
        The availability of specific features depends on the subscription purchased and
        device compatibility.
      </p>

      <h3>C. Wi-Fi Extender Service</h3>
      <p>
        Our Wi-Fi Extender service enables supported Windows laptops and Android devices
        to function as Wi-Fi hotspots or network-extending devices.
      </p>
      <p>The service may include:</p>
      <ul>
        <li>Extending an existing internet connection.</li>
        <li>Connecting multiple devices through the extended network.</li>
        <li>Device management through a user dashboard.</li>
        <li>
          Viewing connected-device information, including device name, type, IP address,
          MAC address, vendor, signal strength and data usage, where supported.
        </li>
        <li>Subscription-based activation and licence management.</li>
      </ul>
      <p>
        The number of supported connections and technical availability may depend on the
        device, operating system and subscription plan.
      </p>

      <h2>3. Eligibility and Account Registration</h2>
      <ul>
        <li>Users must provide accurate and complete information during registration.</li>
        <li>
          You are responsible for maintaining the confidentiality of your account
          credentials.
        </li>
        <li>
          You must not share, misuse, resell or transfer your account without our prior
          written permission.
        </li>
        <li>
          You must notify us promptly if you suspect unauthorised access to your account.
        </li>
        <li>
          We reserve the right to restrict access where fraudulent activity, misuse or
          violations of these terms are identified.
        </li>
      </ul>

      <h2>4. Subscription and Payments</h2>
      <p>
        Our services are offered through paid subscription plans displayed on the website.
      </p>
      <ul>
        <li>
          Applicable subscription charges, duration and features will be communicated
          before payment.
        </li>
        <li>A subscription becomes active after successful payment and confirmation.</li>
        <li>
          Users are responsible for ensuring that their payment information is accurate.
        </li>
        <li>
          Payments are processed through authorised third-party payment service providers.
        </li>
        <li>
          We do not store complete debit or credit card details on our servers unless
          expressly stated.
        </li>
      </ul>
      <p>
        Where recurring billing or automatic renewal is offered, the applicable renewal
        amount, billing frequency and authorisation requirements will be disclosed during
        checkout.
      </p>

      <h2>5. Subscription Activation and Licence Usage</h2>
      <p>
        Access to subscription services is provided after successful payment and
        activation.
      </p>
      <ul>
        <li>
          Certain services may require downloading, installing or activating software on a
          supported device.
        </li>
        <li>Software licences may be linked to a specific device or machine.</li>
        <li>
          Users must comply with the applicable installation and activation instructions.
        </li>
        <li>
          A licence may not be transferable between devices unless the relevant service
          permits it.
        </li>
        <li>
          Free trials, where offered, are subject to the conditions displayed at the time
          of registration.
        </li>
      </ul>
      <p>
        We reserve the right to suspend or deactivate licences where unauthorised sharing,
        duplication or misuse is identified.
      </p>

      <h2>6. Acceptable Use</h2>
      <p>Users agree not to:</p>
      <ul>
        <li>Use our services for illegal activities.</li>
        <li>Attempt unauthorised access to systems, networks or accounts.</li>
        <li>Distribute malware, viruses or harmful software.</li>
        <li>Interfere with the operation or security of our platform.</li>
        <li>
          Reverse engineer, modify, copy or redistribute our software without
          authorisation.
        </li>
        <li>Use our VPN service to facilitate unlawful activities.</li>
        <li>Attempt to bypass licensing, subscription or security restrictions.</li>
      </ul>
      <p>Any violation may result in suspension or termination of access.</p>

      <h2>7. Service Availability and Limitations</h2>
      <p>
        We aim to maintain reliable access to our services. However, uninterrupted
        availability cannot be guaranteed.
      </p>
      <p>Services may occasionally be unavailable due to:</p>
      <ul>
        <li>Scheduled maintenance.</li>
        <li>Software updates.</li>
        <li>Internet connectivity issues.</li>
        <li>Device or operating system incompatibility.</li>
        <li>Third-party infrastructure or service interruptions.</li>
        <li>Circumstances beyond our reasonable control.</li>
      </ul>
      <p>
        We shall not be responsible for interruptions caused by external networks,
        unsupported devices or third-party service providers.
      </p>

      <h2>8. User Responsibilities</h2>
      <p>Users are responsible for:</p>
      <ul>
        <li>Using compatible devices and operating systems.</li>
        <li>Maintaining updated device software.</li>
        <li>Securing their account credentials.</li>
        <li>Following installation and configuration instructions.</li>
        <li>Maintaining a stable internet connection.</li>
        <li>
          Ensuring that their use of our services complies with applicable laws.
        </li>
      </ul>

      <h2>9. Intellectual Property</h2>
      <p>
        All website content, software, logos, graphics, designs, trademarks and other
        materials associated with Suite-X are protected by applicable intellectual
        property laws.
      </p>
      <p>
        Users may not reproduce, distribute, modify, commercially exploit or otherwise use
        our intellectual property without prior written permission.
      </p>

      <h2>10. Suspension and Termination</h2>
      <p>We reserve the right to suspend or terminate access to our services if:</p>
      <ul>
        <li>These Terms and Conditions are violated.</li>
        <li>Fraudulent payment activity is detected.</li>
        <li>An account is involved in unauthorised use.</li>
        <li>A user attempts to compromise the security of our systems.</li>
        <li>Continued service provision is restricted by applicable law.</li>
      </ul>
      <p>Where reasonably possible, users will be notified of such action.</p>

      <h2>11. Third-Party Services</h2>
      <p>
        Our platform may rely on third-party providers for payment processing, software
        infrastructure, hosting, connectivity and other technical services.
      </p>
      <p>
        We are not responsible for the independent policies, availability or actions of
        such third parties.
      </p>

      <h2>12. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by applicable law, Suite-X shall not be liable for
        indirect, incidental or consequential losses arising from the use or inability to
        use our services.
      </p>
      <p>
        Our services are provided to support digital security, privacy and connectivity.
        No service can guarantee complete protection against every cyber threat, malware
        attack, data breach or unauthorised access.
      </p>
      <p>
        Nothing in these terms excludes liability that cannot legally be excluded under
        applicable law.
      </p>

      <h2>13. Changes to These Terms</h2>
      <p>
        We may update these Terms and Conditions from time to time to reflect changes in
        our services, business operations or legal requirements.
      </p>
      <p>
        Updated terms will be published on this website with a revised effective date.
      </p>

      <h2>14. Governing Law and Jurisdiction</h2>
      <p>
        These Terms and Conditions shall be governed by the laws of India, subject to
        applicable mandatory consumer protection laws.
      </p>
    </LegalLayout>
  );
}
