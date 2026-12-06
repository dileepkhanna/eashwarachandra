import Icon from '../components/Icon.jsx';

export default function Legal() {
  return (
    <section className="sec" style={{ paddingTop: 150 }}>
      <div className="wrap">
        <div className="prose">
          <span className="eyebrow">Legal</span>
          <h2 style={{ fontSize: 'clamp(2.2rem,5vw,3.6rem)' }}>Privacy, terms and <em className="s">RERA</em></h2>
          <div className="notice" style={{ margin: '24px 0' }}>Placeholder text. A lawyer must review and replace it before launch.</div>

          <h2 id="privacy">Privacy</h2>
          <p>We collect your name, phone number and message only to respond to your enquiry. We do not sell your data. You can ask us to delete it. Contact: info@example.com. (Sample text.)</p>

          <h2 id="terms">Terms</h2>
          <p>Images, renders and plans are indicative. Prices and availability can change. Please verify approvals and documents before you buy. (Sample text.)</p>

          <h2 id="rera">RERA information</h2>
          <p>Each registered project shows its RERA number on its page. Verify any project on the official sites:</p>
          <ul style={{ marginTop: 12 }}>
            <li><a href="https://rera.telangana.gov.in" target="_blank" rel="noreferrer">Telangana RERA <Icon n="arrow" className="ic" /></a></li>
            <li><a href="https://rera.ap.gov.in" target="_blank" rel="noreferrer">Andhra Pradesh RERA</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
