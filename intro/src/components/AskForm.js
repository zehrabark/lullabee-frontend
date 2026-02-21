import { useEffect, useState } from "react";
import { Alert, UncontrolledAlert } from "reactstrap";
import { Row, Col, Container } from "reactstrap";


function AskForm() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [question, setQuestion] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [questions, setQuestions] = useState([]);

  // Soru geçmişinin fetchlenişi //
  useEffect(() => {
    fetch("http://localhost:3001/questions")
      .then((res) => res.json())
      .then((data) => setQuestions(data));
  }, []);

  // Form submit
 const handleSubmit = (e) => {
  e.preventDefault();

  // ZORUNLU ALAN KONTROLÜ
  if (category === "" || question.trim() === "") {
    setError("Zorunlu alanları doldurunuz.");
    setSuccess(false);
    return;
  }

  //  BACKEND (POST) //
  fetch("http://localhost:3001/questions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: name.trim() === "" ? "Anonim" : name,
      category,
      question,
      createdAt: new Date().toISOString(),
      isOwner: true
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      setQuestions((prev) => [...prev, data]);
      setError("");
      setSuccess(true);

      // Formun temizlenmesi //
      setName("");
      setCategory("");
      setQuestion("");
    });
};

 //  Silme (CRUD) //
  const handleDelete = (id) => {
    fetch(`http://localhost:3001/questions/${id}`, {
      method: "DELETE",
    }).then(() => {
      setQuestions((prev) => prev.filter((q) => q.id !== id));
    });
  };
return (
  <Container className="section ask-container">
    <Row className="section-row">
      {/* SOL TARAF – SORU SOR */}
      <Col md="8" className="ask-form">
        <h2 className="section-title">Soru Sor</h2>

        {error && <Alert color="danger">{error}</Alert>}

        {success && (
          <UncontrolledAlert color="success">
            Sorunuz alınmıştır. En kısa sürede cevaplanacaktır.
          </UncontrolledAlert>
        )}

        <form onSubmit={handleSubmit}  className="ask-form-area">
          <div>
            <label>İsmin (opsiyonel)</label>
            <br />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <br />

          <div>
            <label>Kategori*</label>
            <br />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Seçiniz</option>
              <option>Anne</option>
              <option>Bebek</option>
              <option>Çocuk</option>
              <option>Baba</option>
            </select>
          </div>

          <br />

          <div>
            <label>Sorunuz *</label>
            <br />
            <textarea
              rows="4"
              placeholder="Örn: Bebeğin gazı neden olur?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
          </div>

          <br />

          <button type="submit">Gönder</button>
        </form>
      </Col>

      {/* SAĞ TARAF – BİLGİ + SON SORULAR */}
      <Col md="4" className="ask-info">
      <p className="ask-warning">
  Sorular gizli tutulur.<br />
  Tıbbi durumlar için doktora başvurunuz.
      </p>
        <h5>Son Sorulan Sorular</h5>

    {questions
     .slice(-3)
     .reverse()
     .map((item) => (
    <div key={item.id} className="question-card">
      <small>Soran: {item.name || "Anonim"}</small><br />
      <strong>{item.category}</strong>
      <p>{item.question}</p>

      {item.answered ? (
        <p className="answered">Cevaplandı</p>
      ) : (
        <p className="not-answered">Henüz cevaplanmadı</p>
      )}

      {item.answered && item.answer && (
        <div className="answer-box">
          <strong>Cevap:</strong>
          <p>{item.answer}</p>
        </div>
      )}

      {item.isOwner && (
        <button
          onClick={() => handleDelete(item.id)}
          className="delete-btn"
        >
          Sil
        </button>
      )}
    </div>
  ))}

       </Col>
     </Row>
   </Container>
 );

}

export default AskForm;