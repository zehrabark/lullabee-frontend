import { useState } from "react";
import { 
  Container, Row, Col, Card, CardBody, CardTitle, 
  Button, Modal, ModalHeader, ModalBody 
} from "reactstrap";

function Father() {
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);
  const [modal3, setModal3] = useState(false);

  const toggle1 = () => setModal1(!modal1);
  const toggle2 = () => setModal2(!modal2);
  const toggle3 = () => setModal3(!modal3);

  return (
    <Container className="section">
        <h2 className="section-title text-center">Baba Olmak</h2>
        <p className="section-desc text-center">Babanın ailedeki aktif rolü.</p>
      

      <Row className="section-row">
        <Col md="4" className="content-col">
          <Card className="info-card">
             <img
               src="/comment.png"
               alt="Father"
               className="card-icon"
             /> 
            <CardBody>
              <CardTitle tag="h5">Bebekle İletişim</CardTitle>
              <p>Babanın bebekle kuracağı ilk bağlar ve etkileşim yolları.</p>
              <Button onClick={toggle1} className="card-btn">Detayları Gör</Button>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" className="content-col">
          <Card className="info-card">
             <img
               src="/support.png"
               alt="Father"
               className="card-icon"
             /> 
            <CardBody>
              <CardTitle tag="h5">Aile İçi Dayanışma</CardTitle>
              <p>Ev düzeninde iş bölümü ve eşler arası sağlıklı destek.</p>
              <Button onClick={toggle2} className="card-btn">Detayları Gör</Button>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" className="content-col">
          <Card className="info-card">
             <img
               src="/game.png"
               alt="Father"
               className="card-icon"
             /> 
            <CardBody>
              <CardTitle tag="h5">Eğitici Oyunlar</CardTitle>
              <p>Fiziksel oyun tarzının çocuğun gelişimi üzerindeki etkisi.</p>
              <Button onClick={toggle3} className="card-btn">Detayları Gör</Button>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <Modal isOpen={modal1} toggle={toggle1} className="custom-modal">
        <ModalHeader toggle={toggle1}>Bebekle İletişim</ModalHeader>
        <ModalBody>
          <ul>
           <li>Alt değiştirme ve banyo yaptırma süreçleri bağ kurmak için fırsattır.</li> 
            <li>Bebekle sık sık göz teması kurulmalı ve yumuşak sesle konuşulmalıdır.</li> 
            <li>Ten teması (kanguru bakımı) bebeğin babaya olan güvenini pekiştirir.</li> 
            <li>Kitap okuma saatleri babanın sesini bebeğe tanıtmak için idealdir.</li> 
            <li>Bebeğin ağlama nedenlerini anlamaya çalışmak sabır ve pratik gerektirir.</li> 
          </ul>
        </ModalBody>
      </Modal>

      <Modal isOpen={modal2} toggle={toggle2} className="custom-modal">
        <ModalHeader toggle={toggle2}>Aile İçi Dayanışma</ModalHeader>
        <ModalBody>
          <ul>
           <li>Ev işlerinde aktif rol almak, annenin bebekle ilgilenmesini kolaylaştırır.</li> 
            <li>Bebek bakımıyla ilgili kararların ortaklaşa alınması huzuru artırır.</li> 
            <li>Eşin duygusal ihtiyaçlarına karşı duyarlı ve destekleyici olunmalıdır.</li> 
            <li>Ziyaretçi trafiğini yöneterek ailenin mahremiyeti ve dinlenmesi korunmalıdır.</li> 
            <li>Ebeveynlik yolculuğunda her iki tarafın da dinlenmesine olanak sağlanmalıdır.</li> 
          </ul>
        </ModalBody>
      </Modal>

      <Modal isOpen={modal3} toggle={toggle3} className="custom-modal">
        <ModalHeader toggle={toggle3}>Eğitici Oyunlar</ModalHeader>
        <ModalBody>
          <ul>
           <li>Babalarla yapılan hareketli ve fiziksel oyunlar, çocukların risk yönetimi ve özgüven duygusunu geliştirir.</li> 
            <li>Kitap okuma ve masal anlatma saatleri babanın ses tonuyla birleşince dil gelişimini olumlu etkiler.</li> 
            <li>Dış mekan aktiviteleri, doğa yürüyüşleri ve keşif oyunları babanın rehberliğinde yapılmalıdır.</li> 
            <li>Bloklarla kule yapma veya puzzle çözme gibi yapıcı oyunlar, baba-çocuk arasındaki iş birliğini artırır.</li> 
            <li>Oyun sırasında kazanmaya değil, birlikte vakit geçirmeye ve eğlenmeye odaklanılarak bağ güçlendirilmelidir.</li> 
          </ul>
        </ModalBody>
      </Modal>
    </Container>
  );
}

export default Father;