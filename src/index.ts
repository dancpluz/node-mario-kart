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
  DonkeyKong: { speed: 2, handling: 2, power: 5 },
};

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function getRoadType(): RoadType {
  const roadTypes: RoadType[] = ['Straight', 'Curve', 'Clash'];
  const randomIndex = Math.floor(Math.random() * roadTypes.length);
  return roadTypes[randomIndex] ?? 'Straight';
}

function calculateScore(roadType: RoadType, character: Character) {
  const dice = rollDice();

  switch (roadType) {
    case 'Straight':
      return dice + character.speed;
    case 'Curve':
      return dice + character.handling;
    case 'Clash':
      return dice + character.power;
  }
}

function playRaceEngine(character1: Character, character2: Character) {
  let points1 = 0;
  let points2 = 0;

  let round = 1;
  let roundsLeft = 5;

  while (roundsLeft > 0) {
    console.log(`--- Round ${round} ---`);
    const roadType = getRoadType();
  
    console.log(`Road Type: ${roadType}`);
    const score1 = calculateScore(roadType, character1);
    const score2 = calculateScore(roadType, character2);
    
    if (score1 > score2) {
      points1++;
      if (roadType === 'Clash' && points2 > 0) points2--
    } else if (score2 > score1) {
      points2++;
      if (roadType === 'Clash' && points1 > 0) points1--;
    }
    console.log(points1, points2)
    roundsLeft--;
    round++;
    if (roundsLeft === 0 && points1 === points2) {
      console.log("Empate! Rodada extra de desempate iniciada.");
      roundsLeft++;
    }
  }

  console.log('--- Final Result ---');
  console.log(`Player 1 Points: ${points1}`);
  console.log(`Player 2 Points: ${points2}`);
}

(function main() {
  const characterPlayer1: CharacterName = "Mario";
  const characterPlayer2: CharacterName = "Luigi";

  const player1 = characters[characterPlayer1];
  const player2 = characters[characterPlayer2];

  console.log(`🏁 Corrida entre ${characterPlayer1} e ${characterPlayer2} começando\n`);

  playRaceEngine(player1, player2);

})();