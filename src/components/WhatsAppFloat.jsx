import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppFloat.css";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/5511999990000"
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      aria-label="Fale conosco no WhatsApp"
    >
      <FaWhatsapp size={26} />
    </a>
  );
}
