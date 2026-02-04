#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

// ASCII Art Banner - simple gradient text, no border
const BANNER = `
  \x1b[1m\x1b[38;5;33m███████\x1b[0m \x1b[1m\x1b[38;5;33m██\x1b[0m      \x1b[1m\x1b[38;5;33m██████\x1b[0m  \x1b[1m\x1b[38;5;33m███████\x1b[0m
  \x1b[1m\x1b[38;5;69m██\x1b[0m      \x1b[1m\x1b[38;5;69m██\x1b[0m      \x1b[1m\x1b[38;5;69m██\x1b[0m   \x1b[1m\x1b[38;5;69m██\x1b[0m \x1b[1m\x1b[38;5;69m██\x1b[0m
  \x1b[1m\x1b[38;5;75m███████\x1b[0m \x1b[1m\x1b[38;5;75m██\x1b[0m      \x1b[1m\x1b[38;5;75m██\x1b[0m   \x1b[1m\x1b[38;5;75m██\x1b[0m \x1b[1m\x1b[38;5;75m███████\x1b[0m
  \x1b[1m\x1b[38;5;111m     ██\x1b[0m \x1b[1m\x1b[38;5;111m██\x1b[0m      \x1b[1m\x1b[38;5;111m██\x1b[0m   \x1b[1m\x1b[38;5;111m██\x1b[0m \x1b[1m\x1b[38;5;111m     ██\x1b[0m
  \x1b[1m\x1b[38;5;153m███████\x1b[0m \x1b[1m\x1b[38;5;153m███████\x1b[0m \x1b[1m\x1b[38;5;153m██████\x1b[0m  \x1b[1m\x1b[38;5;153m███████\x1b[0m

    \x1b[1m\x1b[38;5;214m█████\x1b[0m   \x1b[1m\x1b[38;5;214m██████\x1b[0m  \x1b[1m\x1b[38;5;214m███████\x1b[0m \x1b[1m\x1b[38;5;214m███\x1b[0m   \x1b[1m\x1b[38;5;214m██\x1b[0m \x1b[1m\x1b[38;5;214m████████\x1b[0m
   \x1b[1m\x1b[38;5;214m██\x1b[0m   \x1b[1m\x1b[38;5;214m██\x1b[0m \x1b[1m\x1b[38;5;214m██\x1b[0m       \x1b[1m\x1b[38;5;214m██\x1b[0m      \x1b[1m\x1b[38;5;214m████\x1b[0m  \x1b[1m\x1b[38;5;214m██\x1b[0m    \x1b[1m\x1b[38;5;214m██\x1b[0m
   \x1b[1m\x1b[38;5;220m███████\x1b[0m \x1b[1m\x1b[38;5;220m██\x1b[0m  \x1b[1m\x1b[38;5;220m███\x1b[0m \x1b[1m\x1b[38;5;220m█████\x1b[0m   \x1b[1m\x1b[38;5;220m██\x1b[0m \x1b[1m\x1b[38;5;220m██\x1b[0m \x1b[1m\x1b[38;5;220m██\x1b[0m    \x1b[1m\x1b[38;5;220m██\x1b[0m
   \x1b[1m\x1b[38;5;226m██\x1b[0m   \x1b[1m\x1b[38;5;226m██\x1b[0m \x1b[1m\x1b[38;5;226m██\x1b[0m   \x1b[1m\x1b[38;5;226m██\x1b[0m \x1b[1m\x1b[38;5;226m██\x1b[0m      \x1b[1m\x1b[38;5;226m██\x1b[0m  \x1b[1m\x1b[38;5;226m████\x1b[0m    \x1b[1m\x1b[38;5;226m██\x1b[0m
   \x1b[1m\x1b[38;5;228m██\x1b[0m   \x1b[1m\x1b[38;5;228m██\x1b[0m  \x1b[1m\x1b[38;5;228m██████\x1b[0m \x1b[1m\x1b[38;5;228m███████\x1b[0m \x1b[1m\x1b[38;5;228m██\x1b[0m   \x1b[1m\x1b[38;5;228m███\x1b[0m    \x1b[1m\x1b[38;5;228m██\x1b[0m

             \x1b[1m\x1b[38;5;46m██\x1b[0m   \x1b[1m\x1b[38;5;46m██\x1b[0m \x1b[1m\x1b[38;5;46m██\x1b[0m \x1b[1m\x1b[38;5;46m████████\x1b[0m
             \x1b[1m\x1b[38;5;47m██\x1b[0m  \x1b[1m\x1b[38;5;47m██\x1b[0m  \x1b[1m\x1b[38;5;47m██\x1b[0m    \x1b[1m\x1b[38;5;47m██\x1b[0m
             \x1b[1m\x1b[38;5;48m█████\x1b[0m    \x1b[1m\x1b[38;5;48m██\x1b[0m    \x1b[1m\x1b[38;5;48m██\x1b[0m
             \x1b[1m\x1b[38;5;49m██\x1b[0m  \x1b[1m\x1b[38;5;49m██\x1b[0m  \x1b[1m\x1b[38;5;49m██\x1b[0m    \x1b[1m\x1b[38;5;49m██\x1b[0m
             \x1b[1m\x1b[38;5;50m██\x1b[0m   \x1b[1m\x1b[38;5;50m██\x1b[0m \x1b[1m\x1b[38;5;50m██\x1b[0m    \x1b[1m\x1b[38;5;50m██\x1b[0m

  \x1b[38;5;245m⚡ Lightning Design System skills for AI coding agents\x1b[0m
`;

// Agent configurations - easy to extend
const AGENTS = {
  cursor: {
    name: 'Cursor',
    description: 'AI-powered code editor',
    globalPath: path.join(os.homedir(), '.cursor'),
    localDir: '.cursor',  // Directory name for local project installs
    skillsDir: 'skills',
    commandsDir: 'commands',
    rulesDir: 'rules',
  },
  'claude-code': {
    name: 'Claude Code',
    description: 'Anthropic Claude CLI',
    globalPath: path.join(os.homedir(), '.claude'),
    localDir: '.claude',
    skillsDir: 'skills',
    commandsDir: 'commands',
    rulesDir: null, // Uses CLAUDE.md instead
    note: 'Skills auto-generate commands in Claude Code',
  },
  windsurf: {
    name: 'Windsurf',
    description: 'Codeium AI editor',
    globalPath: path.join(os.homedir(), '.codeium', 'windsurf'),
    localDir: '.windsurf',
    skillsDir: 'skills',
    commandsDir: 'commands',
    rulesDir: 'rules',
  },
  opencode: {
    name: 'OpenCode',
    description: 'Open source AI coding CLI',
    globalPath: path.join(os.homedir(), '.config', 'opencode'),
    localDir: '.opencode',
    skillsDir: 'skills',
    commandsDir: 'commands',
    rulesDir: null,
  },
  zed: {
    name: 'Zed',
    description: 'High-performance code editor',
    globalPath: path.join(os.homedir(), '.config', 'zed'),
    localDir: '.zed',
    skillsDir: 'skills',
    commandsDir: 'commands',
    rulesDir: 'rules',
  },
  cline: {
    name: 'Cline',
    description: 'AI coding assistant for VS Code',
    globalPath: path.join(os.homedir(), '.cline'),
    localDir: '.cline',
    skillsDir: 'skills',
    commandsDir: 'commands',
    rulesDir: 'rules',
  },
  codex: {
    name: 'Codex',
    description: 'OpenAI Codex CLI',
    globalPath: path.join(os.homedir(), '.codex'),
    localDir: '.codex',
    skillsDir: 'skills',
    commandsDir: 'commands',
    rulesDir: 'rules',
  },
};

// Installation locations
const LOCATIONS = {
  global: 'Global (all projects)',
  local: 'Local (current project only)',
};

// Colors for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
};

function log(msg, color = '') {
  console.log(`${color}${msg}${colors.reset}`);
}

function logSuccess(msg) {
  log(`✓ ${msg}`, colors.green);
}

function logInfo(msg) {
  log(`  ${msg}`, colors.dim);
}

function logError(msg) {
  log(`✗ ${msg}`, colors.red);
}

function logHeader(msg) {
  console.log();
  log(msg, colors.bright + colors.cyan);
  console.log();
}

function showBanner() {
  console.log(BANNER);
}

// Get the directory where this package is installed
function getPackageRoot() {
  return path.resolve(__dirname, '..');
}

// Copy directory recursively
function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    return { copied: 0, skipped: 0 };
  }

  fs.mkdirSync(dest, { recursive: true });
  
  let copied = 0;
  let skipped = 0;
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      const result = copyDir(srcPath, destPath);
      copied += result.copied;
      skipped += result.skipped;
    } else {
      fs.copyFileSync(srcPath, destPath);
      copied++;
    }
  }
  
  return { copied, skipped };
}

// Install to a specific agent
function installToAgent(agentId, location) {
  const agent = AGENTS[agentId];
  const packageRoot = getPackageRoot();
  
  let basePath;
  if (location === 'global') {
    basePath = agent.globalPath;
  } else {
    // Local install to current project directory
    basePath = path.join(process.cwd(), agent.localDir);
  }
  
  const results = [];
  
  // Install skills
  if (agent.skillsDir) {
    const src = path.join(packageRoot, 'skills');
    const dest = path.join(basePath, agent.skillsDir);
    const result = copyDir(src, dest);
    results.push({ type: 'skills', ...result, dest });
  }
  
  // Install commands
  if (agent.commandsDir) {
    const src = path.join(packageRoot, 'commands');
    const dest = path.join(basePath, agent.commandsDir);
    const result = copyDir(src, dest);
    results.push({ type: 'commands', ...result, dest });
  }
  
  // Install rules (if supported)
  if (agent.rulesDir) {
    const src = path.join(packageRoot, 'rules');
    if (fs.existsSync(src)) {
      const dest = path.join(basePath, agent.rulesDir);
      const result = copyDir(src, dest);
      results.push({ type: 'rules', ...result, dest });
    }
  }
  
  return results;
}

// Parse command line arguments for non-interactive mode
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    agents: [],
    location: null,
    help: false,
    helpHint: false,
    uninstall: false,
  };
  
  for (const arg of args) {
    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--help-hint') {
      options.helpHint = true;
    } else if (arg === '--uninstall') {
      options.uninstall = true;
    } else if (arg === '--global' || arg === '-g') {
      options.location = 'global';
    } else if (arg === '--local' || arg === '-l') {
      options.location = 'local';
    } else if (arg.startsWith('--')) {
      const agentId = arg.slice(2);
      if (AGENTS[agentId]) {
        options.agents.push(agentId);
      }
    }
  }
  
  return options;
}

function showHelp() {
  showBanner();
  
  log('Usage:', colors.bright);
  log('  npx slds-agent-kit                    Interactive mode');
  log('  npx slds-agent-kit [options]          Non-interactive mode');
  console.log();
  
  log('Agent Options:', colors.bright);
  for (const [id, agent] of Object.entries(AGENTS)) {
    log(`  --${id.padEnd(15)} ${agent.name} - ${agent.description}`);
  }
  console.log();
  
  log('Location Options:', colors.bright);
  log('  --global, -g         Install globally (all projects)');
  log('  --local, -l          Install locally (current project)');
  console.log();
  
  log('Other Options:', colors.bright);
  log('  --uninstall          Remove installed files');
  log('  --help, -h           Show this help message');
  console.log();
  
  log('Examples:', colors.bright);
  log('  npx slds-agent-kit                           # Interactive');
  log('  npx slds-agent-kit --cursor --global         # Cursor global');
  log('  npx slds-agent-kit --claude-code --local     # Claude local');
  log('  npx slds-agent-kit --cursor --windsurf -g    # Multiple agents');
  console.log();
}

async function interactiveInstall() {
  // Dynamic import for prompts (ESM compatibility)
  let prompts;
  try {
    prompts = require('prompts');
  } catch (e) {
    logError('Missing dependency. Run: npm install');
    process.exit(1);
  }
  
  showBanner();
  console.log();
  
  // Multi-select agents
  const agentChoices = Object.entries(AGENTS).map(([id, agent]) => ({
    title: `${agent.name}`,
    description: agent.description,
    value: id,
    selected: id === 'cursor' || id === 'claude-code', // Default selections
  }));
  
  const { selectedAgents } = await prompts({
    type: 'multiselect',
    name: 'selectedAgents',
    message: 'Which agents do you want to install for?',
    choices: agentChoices,
    hint: '- Space to select, Enter to confirm',
    instructions: false,
    min: 1,
  });
  
  if (!selectedAgents || selectedAgents.length === 0) {
    log('\nNo agents selected. Exiting.', colors.yellow);
    process.exit(0);
  }
  
  // Select location
  const cwd = process.cwd();
  const cwdName = path.basename(cwd);
  
  const { location } = await prompts({
    type: 'select',
    name: 'location',
    message: 'Where do you want to install?',
    choices: [
      { 
        title: 'Global (all projects)', 
        description: `Install to ~/.<agent>/`,
        value: 'global' 
      },
      { 
        title: `Local (${cwdName}/ only)`, 
        description: `Install to ${cwd}/.<agent>/`,
        value: 'local' 
      },
    ],
  });
  
  if (!location) {
    log('\nNo location selected. Exiting.', colors.yellow);
    process.exit(0);
  }
  
  console.log();
  
  // Install to each selected agent
  for (const agentId of selectedAgents) {
    const agent = AGENTS[agentId];
    log(`Installing to ${agent.name}...`, colors.bright);
    
    try {
      const results = installToAgent(agentId, location);
      
      for (const result of results) {
        if (result.copied > 0) {
          logSuccess(`${result.type}: ${result.copied} files → ${result.dest}`);
        }
      }
      
      if (agent.note) {
        logInfo(agent.note);
      }
    } catch (err) {
      logError(`Failed: ${err.message}`);
    }
    
    console.log();
  }
  
  logHeader('Installation Complete!');
  
  log('Available skills:', colors.bright);
  log('  • slds-authoring - Build SLDS-compliant components');
  log('  • slds-uplift - Migrate from SLDS 1 to SLDS 2');
  log('  • design-planning - Create implementation specs from designs');
  console.log();
  
  log('Try it:', colors.bright);
  log('  "Build an SLDS-compliant data table with sorting"');
  log('  "Upgrade this component to SLDS 2 styling hooks"');
  console.log();
}

async function nonInteractiveInstall(options) {
  showBanner();
  
  if (options.agents.length === 0) {
    logError('No agents specified. Use --cursor, --claude-code, etc.');
    logInfo('Run with --help for usage information.');
    process.exit(1);
  }
  
  if (!options.location) {
    logError('No location specified. Use --global or --local.');
    process.exit(1);
  }
  
  for (const agentId of options.agents) {
    const agent = AGENTS[agentId];
    log(`Installing to ${agent.name} (${options.location})...`, colors.bright);
    
    try {
      const results = installToAgent(agentId, options.location);
      
      for (const result of results) {
        if (result.copied > 0) {
          logSuccess(`${result.type}: ${result.copied} files → ${result.dest}`);
        }
      }
    } catch (err) {
      logError(`Failed: ${err.message}`);
    }
    
    console.log();
  }
  
  logSuccess('Installation complete!');
}

// Main entry point
async function main() {
  const options = parseArgs();
  
  if (options.helpHint) {
    // Silent hint after npm install
    log('\nRun `npx slds-agent-kit` to install to your AI coding agent.\n', colors.dim);
    return;
  }
  
  if (options.help) {
    showHelp();
    return;
  }
  
  // Non-interactive if args provided
  if (options.agents.length > 0 || options.location) {
    await nonInteractiveInstall(options);
  } else {
    await interactiveInstall();
  }
}

main().catch((err) => {
  logError(err.message);
  process.exit(1);
});
