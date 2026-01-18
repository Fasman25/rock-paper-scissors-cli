import { readFileSync, writeFileSync, existsSync } from 'fs';
import chalk from 'chalk';

export const STATS_FILE = './game-stats.json';

export let statistics = {
  wins: 0,
  losses: 0,
  ties: 0,
  totalGames: 0
};

export function loadStatistics() {
  if (existsSync(STATS_FILE)) {
    try {
      statistics = JSON.parse(readFileSync(STATS_FILE, 'utf8'));
    } catch {
      console.log(chalk.yellow('⚠️ Could not read stats file. Starting fresh.'));
    }
  }
}

export function saveStatistics() {
  writeFileSync(STATS_FILE, JSON.stringify(statistics, null, 2));
}