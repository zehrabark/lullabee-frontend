import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
  AccordionItem
} from "reactstrap";

function Faq() {
  const [faqs, setFaqs] = useState([]);
  const [open, setOpen] = useState({});

  useEffect(() => {
    fetch("http://localhost:3001/faqs")
      .then(res => res.json())
      .then(data => setFaqs(data));
  }, []);

  const toggle = (category, id) => {
  setOpen(prev => ({
    ...prev,
    [category]: prev[category] === id ? null : id
  }));
};

  const categories = ["anne", "bebek", "cocuk", "baba"];

  return (
    <div className="section faq-section">
      <h2 className="section-title">Sık Sorulan Sorular</h2>

      {categories.map(category => (
        <div key={category}>
          <h4 style={{ marginTop: "20px" }}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </h4>

          <Accordion open={open[category]} toggle={(id) => toggle(category, id)} className="faq-accordion">
            {faqs
              .filter(item => item.category.toLowerCase() === category)
              .slice(0, 3) 
              .map(item => (
                <AccordionItem key={item.id}>
                  <AccordionHeader targetId={item.id.toString()}>
                    {item.question}
                  </AccordionHeader>
                  <AccordionBody accordionId={item.id.toString()}>
                    {item.answer}
                  </AccordionBody>
                </AccordionItem>
              ))}
          </Accordion>
        </div>
      ))}
    </div>
  );
}

export default Faq;