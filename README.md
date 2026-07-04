# Username Sniper 2026

Terminal tool that generates random Roblox-style usernames based on your rules (length, casing, numbers, special chars).

> Note: this is a name **generator/simulator**, not a real-time Roblox availability checker. The "✓ Available" output is a UI flourish, not a live lookup against Roblox's servers.

## Preview

Interactive menu → configure rules → run generator → see results with a live spinner and speed stats.

## Requirements

- [Node.js](https://nodejs.org) v18+

## Install & Run

```bash
git clone https://github.com/geekedeveloper/username-sniper-2026.git
cd username-sniper-2026
npm install
npm start
```

## Usage

1. Launch with `npm start`.
2. Pick **Configure Username Settings** — set length, char types, how many to generate.
3. Pick **Run Username Generator** — watch it churn out names.
4. **View Credits** for version/dev info.

## Tech

- Node.js (ESM)
- [inquirer](https://www.npmjs.com/package/inquirer) — interactive prompts
- [chalk](https://www.npmjs.com/package/chalk) — terminal colors

## Author

**@adi**

## License

MIT
