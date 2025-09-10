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

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function getRoadType(): RoadType {
  const roadTypes: RoadType[] = ['Straight', 'Curve', 'Clash'];
  const randomIndex = Math.floor(Math.random() * roadTypes.length);
  return roadTypes[randomIndex] ?? 'Straight';
}

async function playRaceEngine(character1: Character, character2: Character) {

}

(async function main() {
  const characterPlayer1: CharacterName = "Mario";
  const characterPlayer2: CharacterName = "Luigi";

  const player1 = characters[characterPlayer1];
  const player2 = characters[characterPlayer2];

  console.log(`🏁 Corrida entre ${characterPlayer1} e ${characterPlayer2} começando\n`);

  await playRaceEngine(player1, player2);

})();