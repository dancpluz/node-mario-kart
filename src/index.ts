import prompts from 'prompts';

const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
};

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

function rollDice(): number {
  return Math.floor(Math.random() * 6) + 1;
}

function getRoadType(): RoadType {
  const roadTypes: RoadType[] = ['Straight', 'Curve', 'Clash'];
  const randomIndex = Math.floor(Math.random() * roadTypes.length);
  return roadTypes[randomIndex] ?? 'Straight';
}

function calculateScore(roadType: RoadType, character: Character): { score: number; dice: number } {
  const dice = rollDice();
  let attribute;

  switch (roadType) {
    case 'Straight':
      attribute = character.speed;
      break;
    case 'Curve':
      attribute = character.handling;
      break;
    case 'Clash':
      attribute = character.power;
      break;
  }
  return { score: dice + attribute, dice };
}

function playRaceEngine(player1Name: CharacterName, player2Name: CharacterName) {
  const character1 = characters[player1Name];
  const character2 = characters[player2Name];

  let points1 = 0;
  let points2 = 0;
  let round = 1;
  let totalRounds = 5;

  while (round <= totalRounds) {
    console.log(`\n${colors.magenta}--- ROUND ${round} ---${colors.reset}`);
    const roadType = getRoadType();

    let roadEmoji = '';
    switch (roadType) {
      case 'Straight': roadEmoji = '🛣️'; break;
      case 'Curve': roadEmoji = '↪️'; break;
      case 'Clash': roadEmoji = '💥'; break;
    }
    console.log(`${roadEmoji} Road Type: ${colors.yellow}${roadType}${colors.reset}`);

    const result1 = calculateScore(roadType, character1);
    const result2 = calculateScore(roadType, character2);

    console.log(`  ${colors.cyan}${player1Name}:${colors.reset} rolled 🎲 (${result1.dice}) + attribute = ${colors.bright}${result1.score}${colors.reset}`);
    console.log(`  ${colors.cyan}${player2Name}:${colors.reset} rolled 🎲 (${result2.dice}) + attribute = ${colors.bright}${result2.score}${colors.reset}`);

    if (result1.score > result2.score) {
      console.log(`${colors.green} ✅ ${player1Name} won the round! +1 point.${colors.reset}`);
      points1++;
      if (roadType === 'Clash' && points2 > 0) {
        console.log(`${colors.red} 💣 Oh no! ${player2Name} lost a point in the clash!${colors.reset}`);
        points2--;
      }
    } else if (result2.score > result1.score) {
      console.log(`${colors.green} ✅ ${player2Name} won the round! +1 point.${colors.reset}`);
      points2++;
      if (roadType === 'Clash' && points1 > 0) {
        console.log(`${colors.red} 💣 Oh no! ${player1Name} lost a point in the clash!${colors.reset}`);
        points1--;
      }
    } else {
      console.log(`${colors.yellow} 🟰 It's a draw! No points awarded.${colors.reset}`);
    }

    console.log(`\n-- SCOREBOARD --`);
    console.log(`${colors.cyan}${player1Name}: ${points1} points${colors.reset}`);
    console.log(`${colors.cyan}${player2Name}: ${points2} points${colors.reset}`);

    if (round === totalRounds && points1 === points2) {
      console.log(`\n${colors.yellow}${colors.bright}TIE-BREAKER! One more round to decide the winner!${colors.reset}`);
      totalRounds++;
    }
    round++;
  }

  console.log(`\n\n${colors.magenta}--- 🏆 FINAL RESULT 🏆 ---${colors.reset}`);
  console.log(`${colors.cyan}${player1Name} finished with ${points1} points.${colors.reset}`);
  console.log(`${colors.cyan}${player2Name} finished with ${points2} points.${colors.reset}`);

  if (points1 > points2) {
    console.log(`\n${colors.green}${colors.bright}🎉 CONGRATULATIONS ${player1Name}! You are the Grand Champion! 🎉${colors.reset}`);
  } else if (points2 > points1) {
    console.log(`\n${colors.green}${colors.bright}🎉 CONGRATULATIONS ${player2Name}! You are the Grand Champion! 🎉${colors.reset}`);
  } else {
    console.log(`\n${colors.yellow}${colors.bright}It's a perfect tie! Both are champions today!${colors.reset}`);
  }
}

(async function main() {
  console.log(`${colors.bright}Welcome to the Mario Kart Racing Game!${colors.reset}`);

  const choices: { title: string; value: CharacterName }[] = [
    { title: '🍄 Mario', value: 'Mario' },
    { title: '🍑 Peach', value: 'Peach' },
    { title: '🦖 Yoshi', value: 'Yoshi' },
    { title: '🐢 Bowser', value: 'Bowser' },
    { title: '🍀 Luigi', value: 'Luigi' },
    { title: '🐵 Donkey Kong', value: 'DonkeyKong' },
  ];

  const response1 = await prompts({
    type: 'select',
    name: 'character',
    message: 'Select Player 1 Character:',
    choices,
  });

  if (!response1.character) {
    console.log(`${colors.red}No character selected. Exiting the game.${colors.reset}`);
    return;
  }

  const response2 = await prompts({
    type: 'select',
    name: 'character',
    message: 'Select Player 2 Character:',
    choices,
  });

  if (!response2.character) {
    console.log(`${colors.red}No character selected. Exiting the game.${colors.reset}`);
    return;
  }

  const characterPlayer1: CharacterName = response1.character;
  const characterPlayer2: CharacterName = response2.character;

  console.log(
    `\n${colors.bright}🏁 Get Ready! The race between ${colors.red}${characterPlayer1}${colors.reset} and ${colors.green}${characterPlayer2}${colors.reset} is about to begin! 🏁\n${colors.reset}`
  );

  playRaceEngine(characterPlayer1, characterPlayer2);
})();