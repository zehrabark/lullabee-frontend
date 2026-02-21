import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";

function Baby() {
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);
  const [modal3, setModal3] = useState(false);

  const toggle1 = () => setModal1(!modal1);
  const toggle2 = () => setModal2(!modal2);
  const toggle3 = () => setModal3(!modal3);

  return (
    <Container className="section">
      <h2 className="section-title text-center">Bebek</h2>
      <p className="section-desc text-center">
        Bebeklerin gelişim sürecinde sık karşılaşılan durumlar ve dikkat edilmesi gereken temel konular.
      </p>

      <Row className="section-row">
        {/* KART 1 - Beslenme */}
        <Col md="4" className="content-col">
          <Card className="info-card">
            <img
              src="/Baby.png"
              alt="Bebek"
              className="card-icon"
            />
            <CardBody>
              <CardTitle tag="h5">Beslenme Düzeni</CardTitle>
              <p>Yenidoğan beslenmesinden ek gıdaya geçişin altın kuralları.</p>
              <Button onClick={toggle1} className="card-btn">
                Detayları Gör
              </Button>
            </CardBody>
          </Card>
        </Col>

        {/* KART 2 - Uyku */}
        <Col md="4" className="content-col">
          <Card className="info-card">
             <img
               src="/Bed.png"
               alt="Bebek"
               className="card-icon"
             />
            <CardBody>
              <CardTitle tag="h5">Uyku ve Güvenlik</CardTitle>
              <p>Güvenli uyku ortamı oluşturma ve bebeklerde uyku rutinleri.</p>
              <Button onClick={toggle2} className="card-btn">
                Detayları Gör
              </Button>
            </CardBody>
          </Card>
        </Col>

        {/* KART 3 -  gelişim ve aşı */}
        <Col md="4" className="content-col">
          <Card className="info-card">
             <img
              src="/Syringe.png"
              alt="Bebek"
              className="card-icon"
             />
            <CardBody>
              <CardTitle tag="h5">Gelişim ve Aşılar</CardTitle> 
              <p>Ay ay gelişim takibi ve yapılması gereken temel aşı süreçleri.</p>
              <Button onClick={toggle3} className="card-btn">
                Detayları Gör
              </Button>
            </CardBody>
          </Card>
        </Col>
      </Row>

      {/* MODAL 1 - BESLENME */}
      <Modal isOpen={modal1} toggle={toggle1} className="custom-modal">
        <ModalHeader toggle={toggle1}>Beslenme Düzeni</ModalHeader>
        <ModalBody>
          <ul>
            <li>İlk 6 ay sadece anne sütü, eksikliğinde doktor onaylı mama verilmelidir.</li> 
            <li>Ek gıdaya geçerken her yeni besin 3 gün kuralı ile test edilmelidir.</li> 
            <li>1 yaşına kadar bal, inek sütü, tuz ve şeker kesinlikle yasaktır.</li>
            <li>Bebeğin ayına uygun porsiyon ölçüleri doktor ile belirlenmelidir.</li>
            <li>Gece beslenmesi, diş çıkarma dönemine göre yavaşça azaltılmalıdır.</li>
            
          </ul>
        </ModalBody>
      </Modal>

      {/* MODAL 2 - UYKU */}
      <Modal isOpen={modal2} toggle={toggle2} className="custom-modal">
        <ModalHeader toggle={toggle2}>Uyku ve Güvenlik</ModalHeader>
        <ModalBody>
          <ul>
            <li>Bebek her zaman sırt üstü ve düz bir yatak yüzeyinde yatırılmalıdır.</li>
            <li>Yatak içerisinde yastık, yorgan veya yumuşak oyuncak bulunmamalıdır.</li>
            <li>Oda sıcaklığı bebekler için ideal olarak 22-24 derece arasında olmalıdır.</li>
            <li>Uyku öncesi rutinler (banyo, masaj) uyku kalitesini doğrudan artırır.</li>
            <li>Bebeklerin yan yatırılması veya yüz üstü yatırılması risklidir.</li>
          </ul>
        </ModalBody>
      </Modal>

      {/* MODAL 3 - AŞI*/}
      <Modal isOpen={modal3} toggle={toggle3} className="custom-modal">
        <ModalHeader toggle={toggle3}>Gelişim ve Aşılar</ModalHeader>
        <ModalBody>
          <ul>
            <li>Sağlık Bakanlığı'nın belirlediği aşı takvimi, bağışıklık sistemi için günü gününe takip edilmelidir.</li>
            <li>Bebeğin kaba motor becerilerini geliştirmek için her gün düzenli "karın üstü vakit" (Tummy Time) yaptırılmalıdır.</li>
            <li>Boy, kilo ve baş çevresi ölçümleri her ay düzenli olarak kaydedilerek büyüme eğrisi izlenmelidir.</li>
            <li>Göz teması kurma, gülümseme ve seslere tepki verme gibi sosyal gelişim basamakları gözlemlenmelidir.</li>
            <li>Aşı sonrası oluşabilecek hafif ateş durumunda doktorun önerdiği yöntemler ve dozlar uygulanmalıdır.</li>
          </ul>
        </ModalBody>
      </Modal>
    </Container>
  );
}

export default Baby;