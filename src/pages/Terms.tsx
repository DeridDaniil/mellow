import { Link } from "react-router-dom";
import { LegalSection, LegalShell } from "../components/legal/LegalShell";

export function Terms() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Terms & Conditions"
      updated="May 2026"
      intro={
        <>
          Mellow is a <strong>demo product built as a portfolio project</strong>.
          It is provided for illustration only, is not a commercial service, and
          is <strong>not medical advice</strong>. These terms describe how such a
          product would be presented.
        </>
      }
    >
      <LegalSection heading="Acceptance of terms">
        <p>
          By viewing this demo you acknowledge that Mellow is a non-commercial,
          portfolio demonstration. There is no paid plan, no account, and no
          ongoing service obligation attached to it.
        </p>
      </LegalSection>

      <LegalSection heading="Not medical or mental health advice">
        <p>
          Mellow is a personal reflection and gentle productivity concept. It
          does <strong>not</strong> diagnose, treat, cure, or prevent any
          condition, and it is not a substitute for professional medical or
          mental health care.
        </p>
        <ul>
          <li>Insights shown in the demo are illustrative, not clinical.</li>
          <li>Nothing here should be used to make health decisions.</li>
          <li>
            If you need support, please contact a qualified professional or local
            emergency services.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="Use of the demo">
        <p>
          You may explore this demo freely for the purpose of evaluating the
          design and front-end implementation. Please don't present it as a real,
          live product or imply that it stores real user data.
        </p>
      </LegalSection>

      <LegalSection heading="Sample content">
        <p>
          All numbers, charts, streaks, notes, and insights displayed in Mellow
          are fabricated sample data created to demonstrate the interface. They do
          not represent any real person or real measurements.
        </p>
      </LegalSection>

      <LegalSection heading="No warranty">
        <p>
          This demo is provided “as is”, without warranties of any kind. Because
          it is a portfolio project, availability, accuracy, and continued
          maintenance are not guaranteed.
        </p>
      </LegalSection>

      <LegalSection heading="Limitation of liability">
        <p>
          To the maximum extent permitted by law, the author is not liable for
          any loss or damage arising from use of, or reliance on, this
          demonstration.
        </p>
      </LegalSection>

      <LegalSection heading="Intellectual property">
        <p>
          “Mellow” and the visuals here were created for this portfolio project.
          The fish motif and playful styling are used as a light visual metaphor
          for flow and are not affiliated with any other brand or product.
        </p>
      </LegalSection>

      <LegalSection heading="Questions">
        <p>
          See the <Link to="/privacy">Privacy Policy</Link> for how data would be
          handled, or return to the <Link to="/">home page</Link>.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
