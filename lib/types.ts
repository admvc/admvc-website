// lib/types.ts
// Tipos partilhados pelo site

/** A campanha da obra (API /api/public/obra): os tijolos calculam-se no site */
export interface DadosObra {
  titulo: string;
  descricao: string;
  chamada?: string | null;
  versiculo?: string | null;
  versiculoRef?: string | null;
  videoUrl?: string | null;
  valorObra: number;
  valorTijolo: number;
  arrecadado: number;
}

/** Congregação vinda do portal (/api/public/congregacoes): só dados públicos */
export interface CongregacaoApi {
  id: number;
  nome: string;
  cidade: string;
  endereco: string;
  mapaUrl: string | null;
  descricao: string | null;
  horarios: { dia: string; hora: string; nome: string }[];
}

/** Evento da agenda (/api/public/eventos): próximos 30 dias, só tipos públicos */
/** Evento com inscrições abertas (portal: /api/public/inscricoes) */
export interface InscricaoAbertaApi {
  slug: string;
  titulo: string;
  subtitulo: string | null;
  inicio: string | null; // null quando a data está por definir
  local: string | null;
  preco_eur: number | null;
  cor: string;
  url: string;
  preco_a_combinar?: boolean;
  data_a_definir?: boolean;
  imagem?: string | null;
  resumo?: string | null;
  vagas_restantes?: number | null;
}

export interface EventoApi {
  id: number;
  nome: string;
  data: string;
  tipo: string;
  congregacao: { nome: string; cidade: string } | null;
}

/** Lider de grupo retornado pela API */
export interface LiderGrupo {
  first_name: string;
  last_name: string;
  avatar_file?: string | null;
}

/** Grupo retornado pela API /api/public/grupos */
export interface Grupo {
  id: number;
  nome: string;
  dia_semana?: string | null;
  horario?: string | null;
  bairro?: string | null;
  cidade?: string | null;
  regiao?: string | null;
  descricao?: string | null;
  categoria?: string | null;
  perfil?: string | null;
  /** Aproximadas (~1 km): a API nunca envia o ponto exato */
  latitude?: number | null;
  longitude?: number | null;
  /** Zona que o grupo abrange, desenhada no portal: [[lat, lng], ...] */
  area?: [number, number][] | null;
  lideres?: LiderGrupo[];
  _count?: { membros: number };
}

/** Resultado generico da API */
export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

/** Estado de retorno das Server Actions de formularios */
export interface FormState {
  success: boolean;
  error?: string;
}
