import { readFileSync, writeFileSync, existsSync } from 'fs';
import chalk from 'chalk';

export const STATS_FILE = './game-stats.json';

export let statistics = {
  wins: 0,
  losses: 0,
  ties: 0,
  totalGames: 0
};

// Load existing statistics if available
export function loadStatistics() {
  try {
    if (existsSync(STATS_FILE)) {
      const data = readFileSync(STATS_FILE, 'utf8');
      statistics = JSON.parse(data);
    }
  } catch (error) {
    console.log(chalk.yellow('No existing statistics found. Starting fresh.'));
  }
}

// Save statistics to file
export function saveStatistics() {
  try {
    writeFileSync(STATS_FILE, JSON.stringify(statistics, null, 2));
  } catch (error) {
    console.error(chalk.red('Error saving statistics:', error.message));
  }
}
