export interface RuleItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  allowed?: string;
  forbidden?: string;
}

export interface RuleSection {
  id: string;
  title: string;
  subtitle: string;
  rules: RuleItem[];
}

export interface PenaltyTier {
  level: string;
  consequence: string;
  examples: string;
}

export const CITY_NAME = "Paralela";

export const RULE_SECTIONS: RuleSection[] = [
  {
    id: "conceitos",
    title: "Conceitos Básicos de RP",
    subtitle: "As regras essenciais que garantem uma história justa e divertida para todo mundo.",
    rules: [
      {
        id: "rdm",
        code: "01",
        title: "RDM — Matar sem motivo",
        summary: "É proibido matar ou atirar em outro jogador sem um motivo claro construído dentro da história (RP).",
        allowed: "Iniciar um conflito após uma briga de facção, cobrança de dívida ou assalto anunciado.",
        forbidden: "Chegar atirando em alguém na rua só porque não gostou da roupa ou para testar uma arma.",
      },
      {
        id: "vdm",
        code: "02",
        title: "VDM — Usar veículo como arma",
        summary: "Não use carros, motos ou aeronaves para atropelar jogadores de propósito.",
        allowed: "Fugir de um tiroteio dirigindo em alta velocidade e acabar encostando em alguém sem intenção.",
        forbidden: "Jogar o carro em cima de um grupo na calçada para derrubar todo mundo.",
      },
      {
        id: "metagaming",
        code: "03",
        title: "Metagaming — Usar informações de fora",
        summary: "Seu personagem só sabe o que viu ou ouviu dentro da cidade. Informações de lives, Discord ou chat fora do jogo não existem para ele.",
        allowed: "Descobrir o esconderijo de um rival seguindo o carro dele dentro do jogo.",
        forbidden: "Ver a localização de alguém em uma transmissão ao vivo e ir lá emboscar.",
      },
      {
        id: "powergaming",
        code: "04",
        title: "Powergaming — Fazer o impossível",
        summary: "Respeite os limites da vida real. Não faça ações absurdas nem force o RP do outro jogador sem dar chance de reação.",
        allowed: "Escapar por um beco a pé ou dirigir um carro esportivo no asfalto.",
        forbidden: "Subir uma montanha íngreme com carro rebaixado ou continuar correndo após cair de um prédio.",
      },
      {
        id: "amor-a-vida",
        code: "05",
        title: "Amor à Vida (Fear RP)",
        summary: "Valorize a vida do seu personagem como se fosse real. Se estiver rendido e em desvantagem, coopere.",
        allowed: "Levantar as mãos e seguir as ordens quando dois assaltantes apontam armas para você.",
        forbidden: "Sacar uma arma ou sair correndo rindo enquanto está com uma pistola apontada para a cabeça.",
      },
      {
        id: "combat-logging",
        code: "06",
        title: "Combat Logging — Desconectar em ação",
        summary: "Nunca saia da cidade no meio de uma abordagem, assalto, perseguição ou enquanto estiver desacordado.",
        allowed: "Se a internet cair, avisar imediatamente no canal de suporte e voltar assim que possível.",
        forbidden: "Fechar o jogo ao ser abordado pela polícia para não perder itens ou ir preso.",
      },
    ],
  },
  {
    id: "zonas-seguras",
    title: "Zonas Seguras (Safe Zones)",
    subtitle: "Locais onde nenhum crime, agressão ou sequestro pode acontecer.",
    rules: [
      {
        id: "locais-safe",
        code: "07",
        title: "Quais são os locais protegidos",
        summary: "Hospital, Delegacia Central, Praça Central, Concessionária, Banco Central (fora de ação marcada) e todas as Garagens Públicas.",
        allowed: "Conversar, negociar veículos, buscar atendimento médico ou guardar seu carro com tranquilidade.",
        forbidden: "Assaltar, sequestrar, furtar veículos ou iniciar brigas dentro ou na porta desses locais.",
      },
      {
        id: "fuga-safe",
        code: "08",
        title: "Proibido usar Zona Segura como escudo",
        summary: "Você não pode correr para uma zona segura para fugir de um assalto ou perseguição que já começou fora dela.",
        allowed: "Entrar no hospital apenas depois que a ação terminou e você não está mais sendo perseguido.",
        forbidden: "Provocar um rival na rua e correr para a Praça Central gritando que está na safe.",
      },
    ],
  },
  {
    id: "acoes",
    title: "Ações, Assaltos e Conflitos",
    subtitle: "Regras claras para que ações policiais e criminosas sejam equilibradas.",
    rules: [
      {
        id: "anuncio-assalto",
        code: "09",
        title: "Anúncio claro em abordagens",
        summary: "Todo assalto precisa ser anunciado de forma audível para a vítima antes de qualquer disparo.",
        allowed: "Abordar de perto, anunciar o assalto pelo microfone e dar tempo para a pessoa reagir.",
        forbidden: "Atirar primeiro e anunciar o assalto depois, ou abordar dentro de carro com vidro fechado sem ser ouvido.",
      },
      {
        id: "refens",
        code: "10",
        title: "Regras com reféns",
        summary: "Reféns devem ser jogadores aleatórios (nunca amigos combinados) e não podem ser executados se a polícia cumprir a negociação.",
        allowed: "Usar um refém para negociar passagem livre na saída de um roubo a loja ou banco.",
        forbidden: "Combinar com um colega da facção para fingir ser refém ou matar o refém sem motivo.",
      },
      {
        id: "loot-abusivo",
        code: "11",
        title: "Limite de itens em assaltos",
        summary: "Em assaltos de rua, não é permitido obrigar a vítima a sacar dinheiro no caixa eletrônico ou transferir veículos.",
        allowed: "Levar itens da mochila e dinheiro vivo que o personagem carrega no momento.",
        forbidden: "Forçar alguém a ir até o banco sacar todo o saldo ou passar a chave de um carro permanente.",
      },
    ],
  },
  {
    id: "servicos-faccoes",
    title: "Polícia, Médicos e Facções",
    subtitle: "Compromissos de quem veste farda ou representa um grupo organizado.",
    rules: [
      {
        id: "servico-publico",
        code: "12",
        title: "Conduta em serviço",
        summary: "Policiais e médicos em serviço devem agir com profissionalismo, respeitar a hierarquia e nunca desviar equipamentos públicos.",
        allowed: "Negociar com calma em ocorrências e priorizar a vida de civis e reféns.",
        forbidden: "Vender armamento da corporação ou se recusar a atender um jogador por rivalidade pessoal.",
      },
      {
        id: "faccoes-respeito",
        code: "13",
        title: "Convivência entre facções",
        summary: "Disputas de território precisam ter motivo em RP. Invasões de sede exigem aviso prévio e aprovação da administração.",
        allowed: "Negociar alianças, disputar pontos de venda e resolver rivalidades com diálogo antes do confronto.",
        forbidden: "Invadir a base de outra facção de madrugada sem motivo ou acampar na saída do hospital.",
      },
    ],
  },
];

export const PENALTY_TIERS: PenaltyTier[] = [
  {
    level: "Advertência Verbal",
    consequence: "Orientação da equipe sem registro grave",
    examples: "Deslizes leves de iniciantes que colaboram para corrigir o erro na hora.",
  },
  {
    level: "Advertência 1 e 2",
    consequence: "Registro na ficha + prisão administrativa",
    examples: "Powergaming, quebra de Amor à Vida ou uso de Zona Segura como fuga.",
  },
  {
    level: "Banimento Temporário (3 a 15 dias)",
    consequence: "Afastamento da cidade",
    examples: "RDM, VDM, Combat Logging ou acúmulo de advertências.",
  },
  {
    level: "Banimento Permanente",
    consequence: "Remoção definitiva sem direito a retorno",
    examples: "Uso de cheats/hacks, ofensas graves (racismo, preconceito), ou Metagaming recorrente.",
  },
];