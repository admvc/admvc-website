// Eventos com inscrições abertas (do portal): cartão com imagem, resumo, chips e o botão
// "Inscrever-me", que abre a página de inscrição no portal. Sem eventos abertos, não aparece.
import { CalendarDays, MapPin, Tag, Users } from "lucide-react";
import { CLOUD_API_URL } from "@/lib/constants";
import type { InscricaoAbertaApi } from "@/lib/types";

async function obterInscricoes(): Promise<InscricaoAbertaApi[]> {
  try {
    const res = await fetch(`${CLOUD_API_URL}/api/public/inscricoes`, { next: { revalidate: 300 } });
    const json = await res.json();
    return json.ok && Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

// A hora está gravada "de parede" (como na agenda do portal): mostra-se tal como está
function quando(e: InscricaoAbertaApi) {
  if (e.data_a_definir || !e.inicio) return "Data a definir";
  const d = new Date(e.inicio);
  const dia = d.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  const hora = d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
  return `${dia.charAt(0).toUpperCase()}${dia.slice(1)} · ${hora}`;
}

// Texto escuro ou claro, conforme o contraste com a cor do evento
function luminancia(hex: string) {
  const h = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.slice(1) : "3F6B4F";
  const [r, g, b] = [0, 2, 4].map((i) => {
    const s = parseInt(h.slice(i, i + 2), 16) / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const textoSobre = (cor: string) => ((1.05 / (luminancia(cor) + 0.05)) >= ((luminancia(cor) + 0.05) / 0.06) ? "#ffffff" : "#1f1712");

export default async function InscricoesAbertas() {
  const eventos = await obterInscricoes();
  if (eventos.length === 0) return null;

  return (
    <section aria-label="Inscrições abertas" className="space-y-5">
      {eventos.map((e) => {
        const cor = /^#[0-9a-fA-F]{6}$/.test(e.cor) ? e.cor : "#3F6B4F";
        const topo = `color-mix(in srgb, ${cor} 14%, #0b0806)`;
        const chips: { Icone: typeof CalendarDays; texto: string }[] = [{ Icone: CalendarDays, texto: quando(e) }];
        if (e.local) chips.push({ Icone: MapPin, texto: e.local });
        if (e.vagas_restantes != null) chips.push({ Icone: Users, texto: e.vagas_restantes === 0 ? "Vagas preenchidas" : `${e.vagas_restantes} ${e.vagas_restantes === 1 ? "vaga" : "vagas"}` });
        if (e.preco_a_combinar) chips.push({ Icone: Tag, texto: "Preço a combinar" });
        else if (e.preco_eur) chips.push({ Icone: Tag, texto: `${e.preco_eur.toLocaleString("pt-PT")} €` });

        return (
          <article key={e.slug} className="overflow-hidden rounded-2xl border bg-bg2 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
            style={{ borderColor: `${cor}66` }}>
            {e.imagem && (
              <div className="flex items-center justify-center p-6 md:p-8"
                style={{ background: `radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, ${cor} 28%, ${topo}) 0%, ${topo} 70%)` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.imagem} alt={e.titulo} loading="lazy"
                  className="h-auto max-h-44 md:max-h-56 w-auto max-w-full object-contain rounded-lg"
                  style={{ filter: "drop-shadow(0 10px 24px rgba(0,0,0,.45))" }} />
              </div>
            )}
            <div className={`p-6 md:p-8 flex flex-col justify-center gap-3 ${e.imagem ? "" : "md:col-span-2"}`}>
              <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: `color-mix(in srgb, ${cor} 65%, #ffffff)` }}>Inscrições abertas</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-fg leading-tight">{e.titulo}</h2>
              {e.subtitulo && <p className="text-muted">{e.subtitulo}</p>}
              {e.resumo && <p className="text-fg/80 leading-relaxed max-w-prose">{e.resumo}</p>}
              <ul className="flex flex-wrap gap-2 pt-1">
                {chips.map(({ Icone, texto }) => (
                  <li key={texto} className="inline-flex items-center gap-1.5 rounded-full border border-fg/15 px-3 py-1.5 text-sm font-medium text-fg">
                    <Icone size={15} aria-hidden style={{ color: cor }} className="shrink-0" />
                    {texto}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a href={e.url} className="inline-flex min-h-[48px] w-full md:w-auto items-center justify-center rounded-xl px-7 text-base font-bold shadow-sm hover:opacity-90"
                  style={{ background: cor, color: textoSobre(cor) }}>
                  Inscrever-me
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
