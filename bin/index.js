#!/usr/bin/env node
import { program } from 'commander';
import { showMainMenu } from '../src/lib/gameLogic.js';
import { loadStatistics } from '../src/lib/state.js';

program.name('rockpaperscissors').version('1.0.0');

program
  .command('start')
  .description('Start the Rock-Paper-Scissors game')
  .action(async () => {
    loadStatistics();
    await showMainMenu();
  });

program.parse(process.argv);

// Run main menu if no command
if (process.argv.length <= 2) {
  loadStatistics();
  showMainMenu();
}