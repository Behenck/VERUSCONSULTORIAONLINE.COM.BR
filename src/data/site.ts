import type { ImageMetadata } from 'astro';

// Todo o conteúdo editável fica aqui. O que está entre [colchetes] ainda precisa ser preenchido.
//
// Fotos: coloque o arquivo em src/assets/, importe no topo deste arquivo
//   import felipe from '../assets/felipe.jpg';
// e use em `foto: felipe`. Sem foto, aparece o placeholder do design.

export const contato = {
  whatsapp: '', // só dígitos, com DDI e DDD. Ex.: 5511999999999
  whatsappLabel: '[seu número]',
  instagram: '', // usuário sem @
  instagramLabel: '[@seuperfil]',
};
export const whatsappUrl = `https://wa.me/${contato.whatsapp}`;
export const instagramUrl = `https://instagram.com/${contato.instagram}`;

export const preco = '[R$ 000]';

export const fotoHero: ImageMetadata | undefined = undefined;

export const menu = [
  { href: '#metodo', label: 'Método' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#time', label: 'Time' },
  { href: '#plano', label: 'Plano' },
  { href: '#faq', label: 'Dúvidas' },
];

export const diferenciais = [
  'Treino personalizado',
  'Nutrição individualizada',
  'Ajustes por dados',
  'Educação de treino',
];

export const passos = [
  { titulo: 'Avaliação', texto: 'Você conta sua rotina, seu histórico e o seu objetivo. É daí que sai o seu plano.' },
  { titulo: 'Seu plano', texto: 'Treino e dieta montados pra você, pensando na sua rotina e no tempo que você tem pra treinar.' },
  { titulo: 'Check-in semanal', texto: 'Toda semana você conta como foi e a gente acompanha de perto a sua evolução.' },
  { titulo: 'Ajustes', texto: 'Com base no seu check-in, o plano é ajustado pra você continuar evoluindo.' },
];

interface Aluno {
  nome: string;
  prazo: string;
  destaque: string;
  texto: string;
  foto?: ImageMetadata;
}
export const alunos: Aluno[] = [
  { nome: 'Greice Tomé', prazo: '30 DIAS', destaque: '30 dias', texto: 'Resultado visível já no primeiro mês' },
  { nome: 'Lucas Moura', prazo: '3 MESES', destaque: '−20 kg', texto: 'Perdeu 20 kg em 3 meses depois de fraturar a clavícula' },
  { nome: 'Maicon Oliveira', prazo: '< 30 DIAS', destaque: 'Definição', texto: 'Definição no tronco em menos de 30 dias' },
  { nome: '[Nome do aluno]', prazo: '[PRAZO]', destaque: '[Resultado]', texto: '[Descrição curta do resultado]' },
  { nome: '[Nome do aluno]', prazo: '[PRAZO]', destaque: '[Resultado]', texto: '[Descrição curta do resultado]' },
  { nome: '[Nome do aluno]', prazo: '[PRAZO]', destaque: '[Resultado]', texto: '[Descrição curta do resultado]' },
];

interface Membro {
  nome: string;
  cargo: string;
  selo: string;
  texto: string;
  placeholder: string;
  foto?: ImageMetadata;
}
export const time: Membro[] = [
  {
    nome: 'Felipe Curvelo',
    cargo: 'Fundador & Head Coach',
    selo: 'Campeão WRPF',
    texto: 'Fundador da Verus, campeão na WRPF e treinador de atletas campeões da federação.',
    placeholder: 'Foto Felipe · P&B',
  },
  {
    nome: 'Gustavo [Sobrenome]',
    cargo: 'Nutricionista',
    selo: 'Nutrição',
    texto: 'Cuida da parte de nutrição do seu plano, alinhada com o seu treino.',
    placeholder: 'Foto Gustavo · P&B',
  },
];

export const itensPlano = [
  'Treino individualizado',
  'Orientação nutricional individualizada',
  'Check-in semanal com ajustes no plano',
  'Suporte direto pelo WhatsApp',
  'Educação de treino e nutrição',
  'E-book Verus Training Method',
];

export const faqs = [
  { p: 'Como funciona o acompanhamento?', r: 'Você recebe seu treino e sua dieta e, toda semana, faz um check-in com a gente. A partir dele, ajustamos o que for preciso.' },
  { p: 'Como falo com o coach?', r: 'Pelo WhatsApp, direto com a equipe.' },
  { p: 'O que vem no Plano Verus?', r: 'Treino individualizado, orientação nutricional, check-in semanal, suporte no WhatsApp, conteúdo sobre treino e nutrição e o e-book Verus Training Method.' },
  { p: 'Em quanto tempo vocês respondem?', r: 'Em até 24 horas depois que você solicitar o atendimento.' },
];
