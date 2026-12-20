import { Container } from '../ui/Container.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import './DisclaimerPage.css'

function DisclaimerPage() {
  return (
    <>
      <PageIntro
        eyebrow="Website information"
        title="Website disclaimer."
        copy="Please review this information when using the FBNI website."
      />
      <section className="disclaimer-content">
        <Container className="disclaimer-body">
          <p className="disclaimer-lede">
            The information on this website is provided to help visitors learn about FBNI, its programmes and its events.
          </p>
          <section>
            <h2>Information and events</h2>
            <p>
              We aim to keep website information accurate and current, but details may change. Event dates, times, venues and arrangements can be updated or cancelled. Please contact FBNI to confirm details before making travel or attendance plans.
            </p>
          </section>
          <section>
            <h2>External services</h2>
            <p>
              This website may link to services operated by others, including WhatsApp. Those services have their own terms, privacy practices and availability, which FBNI does not control. A link is provided for convenience and does not mean FBNI controls or endorses all content on that service.
            </p>
          </section>
          <section>
            <h2>Contact form and WhatsApp</h2>
            <p>
              Submitting the contact form opens a WhatsApp link with the name, email address and message you entered prefilled. Those details are shared with WhatsApp to prepare the message. The message is not sent to FBNI until you choose to send it in WhatsApp.
            </p>
          </section>
          <p className="disclaimer-note">
            This page is a general website disclaimer, not a comprehensive privacy notice or legal advice. FBNI should provide a separate privacy notice explaining its personal-data practices.
          </p>
        </Container>
      </section>
    </>
  )
}

export default DisclaimerPage
