import { useState } from "react";
import { 
  Container, Row, Col, Card, CardBody, CardTitle, 
  Button, Modal, ModalHeader, ModalBody 
} from "reactstrap";

function Mother() {
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);
  const [modal3, setModal3] = useState(false);

  const toggle1 = () => setModal1(!modal1);
  const toggle2 = () => setModal2(!modal2);
  const toggle3 = () => setModal3(!modal3);

  return (
    <Container className="section">  
        <h2 className="section-title text-center">Anne Sağlığı</h2>
        <p className="section-desc text-center">Doğum sonrası süreç ve öz bakım rehberi.</p>
      

      <Row className="section-row">
        <Col md="4" className="content-col">
          <Card className="info-card">
            <img
              src="/yogi.png"
              alt="Mother"
              className="card-icon"
            /> 
            <CardBody>
              <CardTitle tag="h5">Fiziksel Toparlanma</CardTitle>
              <p>Doğum sonrası vücut sağlığı ve enerji toplama yöntemleri.</p>
              <Button onClick={toggle1}  className="card-btn">Detayları Gör</Button>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" className="content-col">
          <Card className="info-card">
             <img
               src="/pscho.png"
               alt="Mother"
               className="card-icon"
             /> 
            <CardBody>
              <CardTitle tag="h5">Psikolojik Denge</CardTitle>
              <p>Anneliğin ilk dönemlerinde ruhsal sağlık ve motivasyon.</p>
              <Button onClick={toggle2}  className="card-btn">Detayları Gör</Button>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" className="content-col">
          <Card className="info-card">
            <img
              src="/latte.png"
              alt="Mother"
              className="card-icon"
            />  
            <CardBody>
              <CardTitle tag="h5">Dinlenme ve Öz Bakım</CardTitle>
              <p>Annenin kendine vakit ayırması ve uyku düzeni yönetimi.</p>
              <Button onClick={toggle3}  className="card-btn">Detayları Gör</Button>
            </CardBody>
          </Card>
        </Col>
      </Row>

      {/* MODALLAR */}
      <Modal isOpen={modal1} toggle={toggle1} className="custom-modal">
        <ModalHeader toggle={toggle1}>Fiziksel Toparlanma</ModalHeader>
        <ModalBody>
          <ul>
            <li>Pelvik taban kaslarını güçlendirmek için Kegel egzersizleri yapılmalıdır.</li> 
            <li>Günlük su tüketimi emzirme süreci için en az 3 litreye çıkarılmalıdır.</li> 
            <li>Protein, kalsiyum ve demir odaklı beslenme planı uygulanmalıdır.</li>
            <li>Doktor onayı alındıktan sonra hafif tempoda yürüyüşlere başlanmalıdır.</li>
            <li>Ağır yük kaldırmaktan ve ani hareketlerden ilk aylarda kaçınılmalıdır.</li> 
          </ul>
        </ModalBody>
      </Modal>

      <Modal isOpen={modal2} toggle={toggle2} className="custom-modal">
        <ModalHeader toggle={toggle2}>Psikolojik Denge</ModalHeader>
        <ModalBody>
          <ul>
            <li>"Mükemmel anne" olma kaygısı yerine gerçekçi hedeflere odaklanılmalıdır.</li> 
            <li>Günlük 15 dakikalık kısa molalar zihinsel yorgunluğu hafifletir.</li> 
            <li>Çevreden gelen yardım teklifleri kabul edilerek dinlenmeye vakit ayrılmalıdır.</li> 
            <li>Sosyal izolasyondan kaçınarak diğer annelerle deneyim paylaşılmalıdır.</li> 
            <li>Uzun süren mutsuzluk hallerinde profesyonel psikolojik destek alınmalıdır.</li> 
          </ul>
        </ModalBody>
      </Modal>

      <Modal isOpen={modal3} toggle={toggle3} className="custom-modal">
        <ModalHeader toggle={toggle3}>Dinlenme ve Öz Bakım</ModalHeader>
        <ModalBody>
          <ul>
           <li>Bebek uyuduğunda ev işlerine odaklanmak yerine, anne de kısa şekerlemelerle fiziksel dinlenmeyi seçmelidir.</li> 
            <li>Gün içinde zihinsel yorgunluğu atmak için 15-20 dakikalık sessiz vakitler veya kısa bir duş rutini oluşturulmalıdır.</li> 
            <li>Çevreden ve aile büyüklerinden gelen yardım teklifleri suçluluk duymadan kabul edilmeli ve dinlenmeye vakit ayrılmalıdır.</li> 
            <li>Anne, emzirme ve bakım saatleri dışında kendi sevdiği bir hobiye veya müziğe vakit ayırarak motivasyonunu korumalıdır.</li> 
            <li>Kaliteli uyku için yatak odası karanlık ve serin tutulmalı, yatmadan önce kafein tüketimi sınırlandırılmalıdır.</li> 
          </ul>
        </ModalBody>
      </Modal>
    </Container>
  );
}

export default Mother;