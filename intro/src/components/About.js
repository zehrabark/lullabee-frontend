import { Container, Row, Col } from "reactstrap";
import familyFoto from "../assets/familyFoto.jpeg";

function About() {
  return (
    <div>
     <div className="about-hero">
     <img src={familyFoto} alt="Aile" className="about-bg" />
     </div>

    <Container className="section">
      
      {/* ÜST HAKKINDA METNİ */}
      <div className="about-header">
        <h2 className="section-title">Hakkında</h2>
        <p className="section-desc">
          Lullabee, ebeveynlerin anne, bebek ve çocuk gelişimi hakkında
          güvenilir bilgiye ulaşmasını ve soru sorabilmesini sağlayan
          bir destek platformudur.
        </p>
      </div>

      {/* ALT GRID YAPI */}
      <Row className="section-row">
        <Col md="6" className="about-box">
          <h4>Misyonumuz</h4>
          <p>
            Ebeveynlerin doğru bilgiye kolayca ulaşmasını sağlamak,
            bilinçli ve güvenli bir ebeveynlik sürecini desteklemek.
          </p>
        </Col>

        <Col md="6" className="about-box">
          <h4>Vizyonumuz</h4>
          <p>
            Türkiye’de ebeveynler için güvenilir, erişilebilir ve
            sürdürülebilir bir dijital destek platformu olmak.
          </p>
        </Col>
      </Row>
    </Container>
  </div> 
  );
}
 
export default About;