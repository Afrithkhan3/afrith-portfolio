import { personal } from "../data/portfolio";

export default function WhatsAppButton() {
  const number = personal.phone.replace(/\D/g, "");
  const message = encodeURIComponent(
    "Hello Afrith, I found your portfolio and would like to connect."
  );

  return (
    <a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 border text-[10px] tracking-[0.15em] uppercase transition-all duration-300 hover:-translate-y-1"
      style={{
        fontFamily: "'JetBrains Mono',monospace",
        color: "var(--gold)",
        borderColor: "rgba(200,169,110,0.5)",
        background: "rgba(5,5,8,0.85)",
        backdropFilter: "blur(12px)",
      }}
    >
      <span
        className="w-2 h-2 rounded-full"
        style={{ background: "#4caf82", boxShadow: "0 0 8px #4caf82" }}
      />
      WhatsApp me
    </a>
  );
}
