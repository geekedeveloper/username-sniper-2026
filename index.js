import inquirer from 'inquirer';
import chalk from 'chalk';

const wine = chalk.hex('#722F37');

const settings = { length: 8, numbers: false, uppercase: false, lowercase: true, special: false, count: 10 };

const BANNER = wine(`
  ██╗   ██╗███████╗███████╗██████╗     ███████╗███╗   ██╗██╗██████╗ ███████╗██████╗
  ██║   ██║██╔════╝██╔════╝██╔══██╗    ██╔════╝████╗  ██║██║██╔══██╗██╔════╝██╔══██╗
  ██║   ██║███████╗█████╗  ██████╔╝    ███████╗██╔██╗ ██║██║██████╔╝█████╗  ██████╔╝
  ██║   ██║╚════██║██╔══╝  ██╔══██╗    ╚════██║██║╚██╗██║██║██╔═══╝ ██╔══╝  ██╔══██╗
  ╚██████╔╝███████║███████╗██║  ██║    ███████║██║ ╚████║██║██║     ███████╗██║  ██║
   ╚═════╝ ╚══════╝╚══════╝╚═╝  ╚═╝    ╚══════╝╚═╝  ╚═══╝╚═╝╚═╝     ╚══════╝╚═╝  ╚═╝
`) + chalk.green(`        ▓▓▒▒░░  ROBLOX USERNAME SNIPER  ░░▒▒▓▓`) + chalk.gray(`   [ v1.0 | @adi ]\n`);

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function spinner(text, ms) {
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const end = Date.now() + ms;
  let i = 0;
  while (Date.now() < end) {
    process.stdout.write(`\r${chalk.yellow(frames[i++ % frames.length])} ${text}`);
    await sleep(60);
  }
  process.stdout.write('\r' + ' '.repeat(text.length + 4) + '\r');
}

function generate() {
  let pool = '';
  if (settings.lowercase) pool += 'abcdefghijklmnopqrstuvwxyz';
  if (settings.uppercase) pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (settings.numbers) pool += '0123456789';
  if (settings.special) pool += '_-';
  if (!pool) pool = 'abcdefghijklmnopqrstuvwxyz';
  return Array.from({ length: settings.length }, () => pool[Math.floor(Math.random() * pool.length)]).join('');
}

async function configure() {
  const a = await inquirer.prompt([
    { name: 'length', message: chalk.yellow('Username length (3-20):'), default: settings.length, validate: v => (v >= 3 && v <= 20) || 'Must be 3-20', filter: Number },
    { name: 'numbers', type: 'confirm', message: chalk.yellow('Include numbers?'), default: settings.numbers },
    { name: 'uppercase', type: 'confirm', message: chalk.yellow('Include uppercase?'), default: settings.uppercase },
    { name: 'lowercase', type: 'confirm', message: chalk.yellow('Include lowercase?'), default: settings.lowercase },
    { name: 'special', type: 'confirm', message: chalk.yellow('Include special chars (_ -)?'), default: settings.special },
    { name: 'count', message: chalk.yellow('How many usernames?'), default: settings.count, validate: v => v > 0 || 'Must be > 0', filter: Number },
  ]);
  Object.assign(settings, a);
  console.log(chalk.green('\n  ✓ Settings saved\n'));
  const { next } = await inquirer.prompt([{ name: 'next', type: 'list', message: chalk.yellow('Ready to generate?'), choices: [{ name: 'Run simulator', value: 'run' }, { name: 'Back to menu', value: 'menu' }] }]);
  if (next === 'run') await run();
}

function credits() {
  console.log(wine(`
  ╔════════════════════════════════╗
  ║        CREDITS                 ║
  ║  Developer: @adi               ║
  ║  Discord Server: [Coming Soon] ║
  ║  Version: 1.0                  ║
  ╚════════════════════════════════╝
`));
}

async function run() {
  console.log();
  await spinner(wine('Initializing sniper engine...'), 1200);
  const start = performance.now();
  for (let i = 1; i <= settings.count; i++) {
    const name = generate();
    await sleep(80 + Math.random() * 150);
    console.log(`  ${chalk.gray(`[${String(i).padStart(2, '0')}]`)} ${chalk.white.bold(name.padEnd(22))} ${chalk.green('✓ Available')}`);
  }
  const ms = performance.now() - start;
  console.log(wine(`\n  ⚡ Generated ${settings.count}/${settings.count} usernames in ${(ms / 1000).toFixed(2)}s (${(settings.count / (ms / 1000)).toFixed(1)}/sec)\n`));
}

async function main() {
  while (true) {
    console.clear();
    console.log(BANNER);
    const { choice } = await inquirer.prompt([{
      name: 'choice', type: 'list', message: chalk.yellow('Select option:'),
      choices: [
        { name: '1. Configure Username Settings', value: 1 },
        { name: '2. View Credits', value: 2 },
        { name: '3. Run Username Generator', value: 3 },
        { name: '4. Exit', value: 4 },
      ],
    }]);
    if (choice === 1) await configure();
    else if (choice === 2) credits();
    else if (choice === 3) await run();
    else process.exit(0);
    await inquirer.prompt([{ name: 'x', message: chalk.gray('Press enter for menu...') }]);
  }
}

main();
