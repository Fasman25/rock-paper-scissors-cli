#!/usr/bin/env node

import { showMainMenu } from './gameLogic.js';
import { loadStatistics } from './state.js';

loadStatistics();
showMainMenu();

