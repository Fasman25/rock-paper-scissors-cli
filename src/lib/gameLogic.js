import inquirer from '@inquirer/prompts';
import chalk from 'chalk';
import { getComputerMove, determineWinner } from './state.js';

export async function showMainMenu() {
    console.log(chalk.cyan('\n🎮 Rock-Paper-Scissors CLI Game 🎮'));
    // ...rest of menu logic using inquirer.select, etc.
}
