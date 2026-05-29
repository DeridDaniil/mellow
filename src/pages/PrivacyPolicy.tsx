import { Link } from "react-router-dom";
import { LegalSection, LegalShell } from "../components/legal/LegalShell";

export function PrivacyPolicy() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Privacy Policy"
      updated="May 2026"
      intro={
        <>
          Mellow is a <strong>portfolio / demo project</strong>. It does not run a
          real backend and does not collect, store, or transmit real personal or
          sensitive mood data unless someone explicitly implements that
          functionality later. This page exists to show how a privacy policy
          would read for a product like Mellow.
        </>
      }
    >
      <LegalSection heading="Overview">
        <p>
          Mellow is designed for personal reflection, not judgment. This demo is
          a static front-end with no analytics, no tracking pixels, and no
          account system. Any check-in data you see on the page is fictional
          sample content used for illustration.
        </p>
      </LegalSection>

      <LegalSection heading="Information we collect">
        <p>In this demo version, Mellow collects nothing. Specifically:</p>
        <ul>
          <li>No account, email, or password is required or stored.</li>
          <li>No mood, energy, focus, sleep, or habit data leaves your device.</li>
          <li>No cookies are set for advertising or cross-site tracking.</li>
          <li>No third-party analytics SDKs are bundled into this page.</li>
        </ul>
        <p>
          If this project is later extended with a real backend, this section
          would describe exactly what is collected, why, and for how long it is
          retained.
        </p>
      </LegalSection>

      <LegalSection heading="How a real version would handle your data">
        <p>
          A production version of Mellow would be built around a simple
          principle: your check-ins stay yours. That would typically mean:
        </p>
        <ul>
          <li>Private-by-default storage tied only to your own account.</li>
          <li>No public profiles and no social feeds of personal data.</li>
          <li>Clear, plain-language controls to export or delete your data.</li>
          <li>Encryption of sensitive notes in transit and at rest.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Not a medical service">
        <p>
          Mellow does not diagnose, treat, or monitor any medical or mental
          health condition, and it is not a substitute for professional care. If
          you are struggling, please reach out to a qualified professional or a
          local support service.
        </p>
      </LegalSection>

      <LegalSection heading="Children's privacy">
        <p>
          This demo is not directed at children and does not knowingly collect
          information from anyone, including children.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          Because this is a demonstration project, the policy may change as the
          project evolves. Any meaningful change would be reflected by updating
          the “Last updated” date above.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          This is a portfolio piece, so there is no support desk. You can review
          the related terms on the{" "}
          <Link to="/terms">Terms &amp; Conditions</Link> page, or head back to
          the <Link to="/">home page</Link>.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
