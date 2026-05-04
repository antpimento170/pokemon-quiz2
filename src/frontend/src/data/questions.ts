export interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  category: string;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Which type is super effective against Water-type Pokémon?",
    options: ["Fire", "Electric", "Rock", "Normal"],
    correctIndex: 1,
    category: "Type Matchups",
  },
  {
    id: 2,
    question: "What is Pikachu's evolved form?",
    options: ["Raichu", "Electabuzz", "Jolteon", "Luxio"],
    correctIndex: 0,
    category: "Evolution",
  },
  {
    id: 3,
    question: "Which generation introduced the Steel type?",
    options: [
      "Generation I",
      "Generation II",
      "Generation III",
      "Generation IV",
    ],
    correctIndex: 1,
    category: "Generation Facts",
  },
  {
    id: 4,
    question: "Charizard is which combination of types?",
    options: [
      "Fire / Dragon",
      "Fire / Flying",
      "Flying / Dragon",
      "Fire / Normal",
    ],
    correctIndex: 1,
    category: "Type Matchups",
  },
  {
    id: 5,
    question: "How many Pokémon were in the original Generation I Pokédex?",
    options: ["100", "151", "252", "386"],
    correctIndex: 1,
    category: "Generation Facts",
  },
  {
    id: 6,
    question: "What does Eevee evolve into when exposed to a Water Stone?",
    options: ["Flareon", "Vaporeon", "Jolteon", "Espeon"],
    correctIndex: 1,
    category: "Evolution",
  },
  {
    id: 7,
    question: "Which type has no weaknesses in Generation I (before the nerf)?",
    options: ["Normal", "Dragon", "Ghost", "Psychic"],
    correctIndex: 1,
    category: "Type Matchups",
  },
  {
    id: 8,
    question: "Gengar is the evolved form of which Pokémon?",
    options: ["Gastly", "Haunter", "Misdreavus", "Duskull"],
    correctIndex: 1,
    category: "Evolution",
  },
  {
    id: 9,
    question:
      "Which Pokémon is known as the 'Genetic Pokémon' and was created by science?",
    options: ["Mew", "Deoxys", "Mewtwo", "Genesect"],
    correctIndex: 2,
    category: "Generation Facts",
  },
  {
    id: 10,
    question: "Fighting-type moves are super effective against which type?",
    options: ["Ghost", "Psychic", "Normal", "Flying"],
    correctIndex: 2,
    category: "Type Matchups",
  },
];
