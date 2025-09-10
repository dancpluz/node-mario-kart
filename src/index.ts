interface Character {
  speed: number;
  handling: number;
  power: number;
}

type CharacterName = 'Mario' | 'Peach' | 'Yoshi' | 'Bowser' | 'Luigi' | 'DonkeyKong';

type RoadType = 'Straight' | 'Curve' | 'Clash';

const characters: { [key in CharacterName]: Character } = {
  Mario: { speed: 4, handling: 3, power: 3 },
  Peach: { speed: 3, handling: 4, power: 2 },
  Yoshi: { speed: 2, handling: 4, power: 3 },
  Bowser: { speed: 5, handling: 2, power: 5 },
  Luigi: { speed: 3, handling: 4, power: 4 },
  DonkeyKong: { speed: 3, handling: 4, power: 4 },
};

