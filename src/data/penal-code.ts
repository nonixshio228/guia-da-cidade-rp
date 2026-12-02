export interface PenalArticle {
  article: string;
  crime: string;
  sentence: string;
  fine: string;
  notes: string;
}

export const PENAL_CODE_INTRO =
  "Consulte abaixo as infrações, penas, multas e observações aplicadas na cidade Paralela. Estes itens são exemplos temporários e serão substituídos assim que você enviar a tabela oficial.";

export const PENAL_CODE_ARTICLES: PenalArticle[] = [
  {
    article: "Art. 01",
    crime: "Desobediência à ordem policial",
    sentence: "15 meses",
    fine: "R$ 5.000",
    notes: "Aplicável quando o suspeito ignora abordagem ou ordem de parada.",
  },
  {
    article: "Art. 02",
    crime: "Porte ilegal de arma leve",
    sentence: "30 meses",
    fine: "R$ 15.000",
    notes: "Apreensão imediata do armamento e munições.",
  },
  {
    article: "Art. 03",
    crime: "Roubo a estabelecimento",
    sentence: "45 meses",
    fine: "R$ 25.000",
    notes: "Pena cumulativa em caso de refém ou troca de tiros.",
  },
  {
    article: "Art. 04",
    crime: "Homicídio doloso",
    sentence: "60 meses",
    fine: "R$ 40.000",
    notes: "Sem direito a fiança quando houver reincidência.",
  },
];