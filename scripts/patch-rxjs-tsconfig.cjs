const fs = require('node:fs');
const path = require('node:path');

const configPath = path.join(__dirname, '../node_modules/rxjs/tsconfig.json');

if (!fs.existsSync(configPath)) {
  process.exit(0);
}

const config = fs.readFileSync(configPath, 'utf8');
const options = JSON.parse(config).compilerOptions;

// RxJS 7 ships a source config that uses options deprecated in TypeScript 6.
if (options?.moduleResolution === 'node' && options.ignoreDeprecations === undefined) {
  fs.writeFileSync(
    configPath,
    config.replace('"compilerOptions": {', '"compilerOptions": {\n    "ignoreDeprecations": "6.0",'),
  );
}
