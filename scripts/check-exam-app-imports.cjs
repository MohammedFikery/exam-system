const path = require('node:path');
const ts = require('typescript');

const app = path.resolve(__dirname, '../apps/exam-app');
const src = path.join(app, 'src');
const config = ts.readConfigFile(path.join(app, 'tsconfig.app.json'), ts.sys.readFile);
const { options, errors } = ts.parseJsonConfigFileContent(config.config, ts.sys, app);
if (config.error || errors.length) {
  throw new Error(ts.formatDiagnosticsWithColorAndContext(config.error ? [config.error] : errors, {
    getCurrentDirectory: () => app,
    getCanonicalFileName: (file) => file,
    getNewLine: () => '\n',
  }));
}

const normalize = (file) => path.relative(src, file).split(path.sep).join('/');
const files = ts.sys.readDirectory(src, ['.ts']);
const graph = new Map(files.map((file) => [normalize(file), new Set()]));
const resolutionCache = ts.createModuleResolutionCache(app, ts.sys.useCaseSensitiveFileNames ? (file) => file : (file) => file.toLowerCase(), options);
const problems = [];
const featureOf = (file) => /^app\/features\/([^/]+)\//.exec(file)?.[1];

for (const file of files) {
  const source = ts.createSourceFile(file, ts.sys.readFile(file), ts.ScriptTarget.Latest, true);
  const from = normalize(file);

  function check(node, typeOnly, dynamic = false) {
    const specifier = node.text;
    const fail = (reason) => problems.push(`${from}: ${specifier} (${reason})`);
    if (specifier.startsWith('../')) fail('use an application path alias');
    const resolved = ts.resolveModuleName(specifier, file, options, ts.sys, resolutionCache).resolvedModule;
    if (!resolved) {
      fail('unresolved import');
      return;
    }

    const to = normalize(resolved.resolvedFileName);
    if (!graph.has(to)) return;
    graph.get(from).add(to);

    const targetFeature = featureOf(to);
    if (!targetFeature || targetFeature === featureOf(from)) return;

    const coreContract = from.startsWith('app/core/') && typeOnly && specifier === `@${targetFeature}/contracts`;
    const lazyRoute = from === 'app/app.routes.ts' && dynamic && to === `app/features/${targetFeature}/${targetFeature}.routes.ts`;
    if (!coreContract && !lazyRoute) fail(`crosses the ${targetFeature} feature boundary`);
  }

  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      const clause = ts.isImportDeclaration(node) ? node.importClause : node;
      check(node.moduleSpecifier, clause?.isTypeOnly === true);
    } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) {
      check(node.arguments[0], false, true);
    } else if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument) && ts.isStringLiteral(node.argument.literal)) {
      check(node.argument.literal, true);
    }
    node.forEachChild(visit);
  }

  visit(source);
}

const checked = new Set();
const stack = new Set();
function checkCycles(file) {
  if (stack.has(file)) {
    const cycle = [...stack].slice([...stack].indexOf(file));
    problems.push(`Circular dependency: ${[...cycle, file].join(' -> ')}`);
    return;
  }
  if (checked.has(file)) return;
  stack.add(file);
  for (const dependency of graph.get(file)) checkCycles(dependency);
  stack.delete(file);
  checked.add(file);
}
for (const file of graph.keys()) checkCycles(file);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked imports, feature boundaries, and cycles across ${graph.size} TypeScript files.`);
}
