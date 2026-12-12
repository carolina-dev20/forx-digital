import { Clock, ImageOff, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";

/**
 * Ilustração (HTML/CSS) de um card de perfil de empresa num mapa.
 * Sem logo nem marca do Google: é só uma representação genérica.
 *
 * variant "completo": fotos, 5 estrelas, horário e botões Ligar / Rota / WhatsApp.
 * variant "incompleto": sem fotos, sem horário, sem avaliações.
 */
export default function ProfileMockup({
  variant = "completo",
  name = "Seu Salão",
  labels = { call: "Ligar", route: "Rota", whatsapp: "WhatsApp", open: "Aberto agora · fecha às 19h", noPhotos: "Sem fotos", noHours: "Horário não informado", noReviews: "Nenhuma avaliação", category: "Salão de beleza" },
  className = "",
}: {
  variant?: "completo" | "incompleto";
  name?: string;
  labels?: {
    call: string;
    route: string;
    whatsapp: string;
    open: string;
    noPhotos: string;
    noHours: string;
    noReviews: string;
    category: string;
  };
  className?: string;
}) {
  const full = variant === "completo";

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-[22px] border border-[#1a1238]/10 bg-[#eef0f4] p-4 sm:p-5 ${className}`}
    >
      {/* "Mapa" de fundo: ruas em linhas e quarteirões */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,.95) 10px, transparent 10px), linear-gradient(0deg, rgba(255,255,255,.95) 10px, transparent 10px), linear-gradient(35deg, transparent 47%, rgba(255,255,255,.9) 47%, rgba(255,255,255,.9) 53%, transparent 53%)",
          backgroundSize: "120px 90px, 120px 90px, 100% 100%",
          backgroundPosition: "30px 10px, 30px 10px, 0 0",
        }}
      />
      <span className="absolute right-[18%] top-5 h-16 w-24 rounded-xl bg-[#d5ead8]" />
      <span className="absolute bottom-6 left-6 h-12 w-20 rounded-xl bg-[#d7e3f4]" />

      {/* Alfinete no mapa */}
      <div className="relative flex justify-center pb-3 pt-2">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full shadow-[0_8px_20px_rgba(26,18,56,.25)] ${
            full ? "bg-[#7942E8] text-white" : "bg-white text-[#9a96a8]"
          }`}
        >
          <MapPin size={22} />
        </span>
      </div>

      {/* Card do perfil */}
      <div className="relative rounded-2xl bg-white p-4 shadow-[0_14px_40px_rgba(26,18,56,.14)]">
        {full ? (
          <div className="mb-3 grid grid-cols-3 gap-1.5">
            <span className="h-16 rounded-lg bg-gradient-to-br from-[#e9d8ff] to-[#b99aff]" />
            <span className="h-16 rounded-lg bg-gradient-to-br from-[#ffe1ea] to-[#f7a8c4]" />
            <span className="h-16 rounded-lg bg-gradient-to-br from-[#fff1d6] to-[#f5c77e]" />
          </div>
        ) : (
          <div className="mb-3 flex h-16 items-center justify-center gap-2 rounded-lg bg-[#f3f3f6] text-xs text-[#9a96a8]">
            <ImageOff size={16} />
            {labels.noPhotos}
          </div>
        )}

        <p className="text-[17px] font-semibold tracking-[-0.01em] text-[#1a1238]">{name}</p>

        {full ? (
          <div className="mt-1 flex items-center gap-1.5 text-sm text-[#1a1238]">
            <span className="font-medium">5,0</span>
            <span className="flex text-[#f5b400]">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
          </div>
        ) : (
          <p className="mt-1 text-sm text-[#9a96a8]">{labels.noReviews}</p>
        )}

        <p className="mt-0.5 text-[13px] text-[#77708f]">{labels.category}</p>

        <p className={`mt-2 flex items-center gap-1.5 text-[13px] ${full ? "text-[#1e8e3e]" : "text-[#9a96a8]"}`}>
          <Clock size={13} />
          {full ? labels.open : labels.noHours}
        </p>

        {full && (
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { icon: Phone, label: labels.call },
              { icon: Navigation, label: labels.route },
              { icon: MessageCircle, label: labels.whatsapp, strong: true },
            ].map(({ icon: Icon, label, strong }) => (
              <span
                key={label}
                className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium ${
                  strong ? "bg-[#7942E8] text-white" : "bg-[#f1ecfc] text-[#3b0764]"
                }`}
              >
                <Icon size={16} />
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
