export type Profissional = {
  id: number;
  nome: string;
  especialidade: string;
  modalidade: string;
  cidade: string;
  sobre: string;
};

// Dados inventados, apenas para o desafio
export const profissionais: Profissional[] = [
  {
    id: 1,
    nome: "Dra. Ana Souza",
    especialidade: "Psicologia",
    modalidade: "Online",
    cidade: "São Paulo, SP",
    sobre: "Atendimento acolhedor com foco em saúde mental e afirmação de identidade.",
  },
  {
    id: 2,
    nome: "Dr. Bruno Lima",
    especialidade: "Clínica Geral",
    modalidade: "Presencial",
    cidade: "Rio de Janeiro, RJ",
    sobre: "Consultas de rotina e prevenção, com escuta atenta e sem julgamentos.",
  },
  {
    id: 3,
    nome: "Dra. Carla Mendes",
    especialidade: "Endocrinologia",
    modalidade: "Online",
    cidade: "Belo Horizonte, MG",
    sobre: "Acompanhamento hormonal com orientação clara e respeitosa.",
  },
  {
    id: 4,
    nome: "Dr. Diego Alves",
    especialidade: "Psicologia",
    modalidade: "Presencial",
    cidade: "Curitiba, PR",
    sobre: "Terapia individual em um espaço seguro e confidencial.",
  },
];