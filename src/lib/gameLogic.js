import chalk from 'chalk';
import { select, confirm, input } from '@inquirer/prompts';
import { statistics, saveStatistics } from './state.js';

const MOVES = {
  rock: { beats: 'scissors', emoji: '🪨' },
  paper: { beats: 'rock', emoji: '📄' },
  scissors: { beats: 'paper', emoji: '✂️' }
};

function getComputerMove() {
  const moves = Object.keys(MOVES);
  return moves[Math.floor(Math.random() * moves.length)];
}

function determineWinner(player, computer) {
  if (player === computer) return 'tie';
  return MOVES[player].beats === computer ? 'win' : 'loss';
}

export async function playGame() {
  const playerMove = await select({
    message: 'Choose your move:',
    choices: [
      { name: `${chalk.gray('🪨')} Rock`, value: 'rock' },
      { name: `${chalk.gray('📄')} Paper`, value: 'paper' },
      { name: `${chalk.gray('✂️')} Scissors`, value: 'scissors' },
      { name: chalk.yellow('↩️ Back'), value: 'back' }
    ]
  });

  if (playerMove === 'back') return;

  const computerMove = getComputerMove();
  const result = determineWinner(playerMove, computerMove);

  console.log(
    chalk.blue(`\nYou chose: ${MOVES[playerMove].emoji} ${playerMove.toUpperCase()}`)
  );
  console.log(
    chalk.red(`Computer chose: ${MOVES[computerMove].emoji} ${computerMove.toUpperCase()}`)
  );

  if (result === 'win') {
    console.log(chalk.green('\n🎉 You win!'));
    statistics.wins++;
  } else if (result === 'loss') {
    console.log(chalk.red('\n😞 You lose!'));
    statistics.losses++;
  } else {
    console.log(chalk.blue('\n🤝 It\'s a tie!'));
    statistics.ties++;
  }

  statistics.totalGames++;
  saveStatistics();

  if (await confirm({ message: 'Play again?', default: true })) {
    await playGame();
  }
}

export async function resetStatistics() {
  if (await confirm({ message: 'Reset all statistics?', default: false })) {
    statistics.wins = 0;
    statistics.losses = 0;
    statistics.ties = 0;
    statistics.totalGames = 0;
    saveStatistics();
    console.log(chalk.green('✅ Statistics reset.'));
  }
}

export function displayStatistics() {
  const winRate =
    statistics.totalGames > 0
      ? ((statistics.wins / statistics.totalGames) * 100).toFixed(1)
      : 0;

  console.log(chalk.bold.yellow('\n📊 Game Statistics\n'));
  console.log(chalk.green(`🏆 Wins: ${statistics.wins}`));
  console.log(chalk.red(`💔 Losses: ${statistics.losses}`));
  console.log(chalk.blue(`🤝 Ties: ${statistics.ties}`));
  console.log(chalk.magenta(`🎯 Total Games: ${statistics.totalGames}`));
  console.log(chalk.cyan(`📈 Win Rate: ${winRate}%\n`));
}

export async function showMainMenu() {
  console.log(chalk.bold.cyan('\n🎮 Rock-Paper-Scissors CLI 🎮\n'));

  const choice = await select({
    message: 'Main Menu - choose an option:',
    choices: [
      { name: `${chalk.green('▶️')} Start Game`, value: 'play' },
      { name: `${chalk.blue('📊')} View Statistics`, value: 'stats' },
      { name: `${chalk.yellow('🔄')} Reset Statistics`, value: 'reset' },
      { name: `${chalk.red('🚪')} Quit`, value: 'quit' }
    ]
  });

  if (choice === 'play') await playGame();
  if (choice === 'stats') displayStatistics();
  if (choice === 'reset') await resetStatistics();
  if (choice === 'quit') {
    console.log(chalk.cyan('\nGoodbye! 👋\n'));
    return;
  }

  await input({ message: chalk.gray('Press Enter to continue...') });
  await showMainMenu();
}
