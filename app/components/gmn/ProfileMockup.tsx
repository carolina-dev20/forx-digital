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
  name = "Sua Empresa",
  labels = { call: "Ligar", route: "Rota", whatsapp: "WhatsApp", open: "Aberto agora · fecha às 19h", noPhotos: "Sem fotos", noHours: "Horário não informado", noReviews: "Nenhuma avaliação", category: "Empresa local" },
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
      className={`relative overflow-hidden rounded-[22px] border border-white/[0.07] bg-[#111111] p-4 sm:p-5 ${className}`}
    >
      {/* "Mapa" de fundo: ruas em linhas e quarteirões */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,.035) 10px, transparent 10px), linear-gradient(0deg, rgba(255,255,255,.035) 10px, transparent 10px), linear-gradient(35deg, transparent 47%, rgba(255,255,255,.04) 47%, rgba(255,255,255,.04) 53%, transparent 53%)",
          backgroundSize: "120px 90px, 120px 90px, 100% 100%",
          backgroundPosition: "30px 10px, 30px 10px, 0 0",
        }}
      />
      <span className="absolute right-[18%] top-5 h-16 w-24 rounded-xl bg-[#78d0cd]/10" />
      <span className="absolute bottom-6 left-6 h-12 w-20 rounded-xl bg-[#ffd400]/10" />

      {/* Alfinete no mapa */}
      <div className="relative flex justify-center pb-3 pt-2">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full shadow-[0_8px_20px_rgba(0,0,0,.25)] ${
            full ? "bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c]" : "bg-[#111111] text-[#9a96a8]"
          }`}
        >
          <MapPin size={22} />
        </span>
      </div>

      {/* Card do perfil */}
      <div className="relative rounded-2xl bg-[#111111] p-4 shadow-[0_14px_40px_rgba(0,0,0,.14)]">
        {full ? (
          <div className="mb-3 grid grid-cols-3 gap-1.5">
            <span className="h-16 rounded-lg bg-gradient-to-br from-[#ffe776]/70 to-[#78d0cd]/70" />
            <span className="h-16 rounded-lg bg-gradient-to-br from-[#c9c93c]/60 to-[#86ca8a]/50" />
            <span className="h-16 rounded-lg bg-gradient-to-br from-[#78d0cd]/60 to-[#4d9494]/60" />
          </div>
        ) : (
          <div className="mb-3 flex h-16 items-center justify-center gap-2 rounded-lg bg-white/[0.04] text-xs text-[#9a96a8]">
            <ImageOff size={16} />
            {labels.noPhotos}
          </div>
        )}

        <p className="text-[17px] font-semibold tracking-[-0.01em] text-[#fafafa]">{name}</p>

        {full ? (
          <div className="mt-1 flex items-center gap-1.5 text-sm text-[#fafafa]">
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

        <p className="mt-0.5 text-[13px] text-[#6a6a6a]">{labels.category}</p>

        <p className={`mt-2 flex items-center gap-1.5 text-[13px] ${full ? "text-[#23d92c]" : "text-[#9a96a8]"}`}>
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
                  strong ? "bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c]" : "bg-white/[0.04] text-[#ffd400]"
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
