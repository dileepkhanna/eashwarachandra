import Icon from '../components/Icon.jsx';
import { EnquiryForm, Faq, Field, PageHero } from '../components/ui.jsx';
import { EMAIL, FAQ, IMG, PHONE, PHONE_TXT, WA } from '../data.js';

const OPTIONS = ['Sample Layout One', 'Sample Layout Two', 'Sample Layout Three', 'Sample Residency (Hyderabad)', 'Not sure yet'];

export default function Contact() {
  return (
    <>
      <PageHero
        short
        img={IMG.home}
        crumbs={[['Contact']]}
        title="Book a site visit"
        sub="Tell us which project interests you. We will call to confirm a time."
      />

      <section className="sec" style={{ paddingTop: 80 }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 60, alignItems: 'start' }}>
          <div className="rv" style={{ background: '#fff', border: '1px solid var(--line-2)', borderRadius: 'var(--r-lg)', padding: 36, boxShadow: '0 30px 60px -40px rgba(10,27,51,.4)' }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: 6 }}>Request a visit</h2>
            <p className="muted" style={{ marginBottom: 22, fontSize: '.9rem' }}>Demo form. Nothing is sent until a backend is connected.</p>
            <EnquiryForm
              projectOptions={OPTIONS}
              button="Request a visit"
              extra={
                <div className="row">
                  <Field label="Preferred date" name="date" type="date" />
                  <Field label="Preferred time" as="select" name="time" defaultValue="Morning">
                    <option>Morning</option><option>Afternoon</option><option>Evening</option>
                  </Field>
                </div>
              }
            />
          </div>

          <div className="rv d1">
            <span className="eyebrow">Reach us</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)' }}>We reply <em className="s">quickly</em></h2>
            <div className="cards3" style={{ gridTemplateColumns: '1fr 1fr', margin: '30px 0' }}>
              <a className="ccard" href={`tel:${PHONE}`}><span className="ico"><Icon n="phone" /></span><small>Phone</small><b>{PHONE_TXT}</b></a>
              <a className="ccard" href={WA}><span className="ico"><Icon n="wa" /></span><small>WhatsApp</small><b>{PHONE_TXT}</b></a>
              <a className="ccard" href={`mailto:${EMAIL}`}><span className="ico"><Icon n="mail" /></span><small>Email</small><b>{EMAIL}</b></a>
              <div className="ccard"><span className="ico"><Icon n="clock" /></span><small>Hours</small><b>Mon–Sat, 10 am – 6 pm</b></div>
            </div>
            <div className="ccard" style={{ marginBottom: 20 }}>
              <span className="ico"><Icon n="pin" /></span><small>Office</small><b>Sample address, Hyderabad, Telangana</b>
            </div>
            <div className="loc" style={{ gridTemplateColumns: '1fr', margin: 0 }}>
              <iframe title="Office map" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=78.3%2C17.3%2C78.6%2C17.5&layer=mapnik" style={{ minHeight: 280 }} />
            </div>
          </div>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap faq">
          <div className="faq-side rv">
            <span className="eyebrow">FAQ</span>
            <h2>Before you <em className="s">visit</em></h2>
            <p className="lead" style={{ marginTop: 18 }}>Quick answers to what buyers ask us most.</p>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>
    </>
  );
}
