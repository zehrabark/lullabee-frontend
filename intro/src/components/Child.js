import { useState } from "react";
import { 
  Container, Row, Col, Card, CardBody, CardTitle, 
  Button, Modal, ModalHeader, ModalBody 
} from "reactstrap";

function Child() {
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);
  const [modal3, setModal3] = useState(false);

  const toggle1 = () => setModal1(!modal1);
  const toggle2 = () => setModal2(!modal2);
  const toggle3 = () => setModal3(!modal3);

  return (
    <Container className="section">
        <h2 className="section-title text-center">Çocuk Gelişimi</h2>
        <p className="section-desc text-center">2-6 yaş arası gelişim basamakları.</p>
      

      <Row className="section-row">
        <Col md="4" className="content-col">
          <Card className="info-card">
             <img
               src="/Users.png"
               alt="Child"
               className="card-icon"
             />
            <CardBody>
              <CardTitle tag="h5">Sosyal Gelişim</CardTitle>
              <p>2-6 yaş arası çocuklarda arkadaşlık ve iletişim becerileri.</p>
              <Button onClick={toggle1} className="card-btn">Detayları Gör</Button>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" className="content-col">
          <Card className="info-card">
             <img
               src="/Phone.png"
               alt="Child"
               className="card-icon"
             /> 
            <CardBody>
              <CardTitle tag="h5">Dijital Alışkanlıklar</CardTitle>
              <p>Çocuklarda teknoloji kullanımı ve ekran süresi yönetimi.</p>
              <Button onClick={toggle2} className="card-btn">Detayları Gör</Button>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" className="content-col">
          <Card className="info-card">
             <img
               src="/Check.png"
               alt="Child"
               className="card-icon"
             />
            <CardBody>
              <CardTitle tag="h5">Davranış ve Kurallar</CardTitle>
              <p>Akranlarla iletişim becerileri.</p>
              <Button onClick={toggle3} className="card-btn">Detayları Gör</Button>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <Modal isOpen={modal1} toggle={toggle1} className="custom-modal">
        <ModalHeader toggle={toggle1}>Sosyal Gelişim</ModalHeader>
        <ModalBody> 
          <ul>
            <li>Grup oyunları paylaşma ve sıra bekleme gibi temel kuralları öğretir.</li> 
            <li>Çocuğun duygularını isimlendirmesi ve ifade etmesi teşvik edilmelidir.</li> 
            <li>Akran çatışmalarında çocuklara problem çözme yöntemleri gösterilmelidir.</li>
            <li>Kreş ve oyun grupları, okul öncesi hazırlık için büyük önem taşır.</li>
            <li>Empati yeteneği, hikayeler ve rol yapma oyunları ile geliştirilmelidir.</li>
            
          </ul>
          </ModalBody>
      </Modal>

      <Modal isOpen={modal2} toggle={toggle2} className="custom-modal">
        <ModalHeader toggle={toggle2}>Dijital Alışkanlıklar</ModalHeader>
        <ModalBody>
           <ul>
            <li>Günlük toplam ekran süresi eğitici içeriklerle ve 1 saatle sınırlanmalıdır.</li> 
            <li>Yemek masasında veya yatak odasında teknolojik cihaz kullanılmamalıdır.</li> 
            <li>İzlenen içeriklerin şiddet içermediğinden ve yaşa uygunluğundan emin olunmalıdır.</li>
            <li>Dijital oyunlar yerine fiziksel aktiviteler ve kutu oyunları öncelenmelidir.</li>
            <li>İnternet kullanımı mutlaka ebeveyn denetimi ve filtresi altında olmalıdır.</li>
            
          </ul>
        </ModalBody>
      </Modal>

      <Modal isOpen={modal3} toggle={toggle3} className="custom-modal">
        <ModalHeader toggle={toggle3}>Davranış ve Kurallar</ModalHeader>
        <ModalBody>
           <ul>
            <li>Ev içerisindeki kurallar açık, net olmalı ve tüm aile bireyleri tarafından tutarlılıkla uygulanmalıdır.</li> 
            <li>Ceza yöntemi yerine, hatalı davranışın doğal sonuçları çocukla konuşularak farkındalık yaratılmalıdır.</li> 
            <li>Olumlu davranışlar ve çabalar anında fark edilmeli; maddi ödüller yerine sözel takdir tercih edilmelidir.</li>
            <li>Çocuğun kendi kararlarını alabileceği küçük alanlar (kıyafet seçimi vb.) yaratılarak özgüveni desteklenmelidir.</li>
            <li>Öfke nöbetleri sırasında sakin kalınmalı, çocuk sakinleştikten sonra olay üzerine kısa bir konuşma yapılmalıdır.</li>
            
          </ul>
        </ModalBody>
      </Modal>
    </Container>
  );
}

export default Child;