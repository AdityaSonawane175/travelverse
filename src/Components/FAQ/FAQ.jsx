import "./FAQ.css";
import { useState } from "react";

const data = [
  {
    question: "How can I book a trip?",
    answer: "Go to the Booking page, fill in your details and confirm your booking.",
  },
  {
    question: "Are flights included in packages?",
    answer: "Yes, most premium packages include flights, hotels and sightseeing.",
  },
  {
    question: "Can I cancel my booking?",
    answer: "Yes. Cancellation depends on the selected package policy.",
  },
  {
    question: "Do you offer international tours?",
    answer: "Yes. We offer tours across Europe, Asia, Australia and many more.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="faq" data-aos="fade-up">
      <h2>Frequently Asked Questions</h2>

      <div className="faq-container">
        {data.map((item, index) => (
          <div className="faq-item" key={index}>
            <div
              className="faq-question"
              onClick={() => setOpen(open === index ? null : index)}
            >
              <h3>{item.question}</h3>
              <span>{open === index ? "-" : "+"}</span>
            </div>

            {open === index && (
              <p className="faq-answer">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;