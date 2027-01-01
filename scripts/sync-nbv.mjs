#!/usr/bin/env node
// Syncs NeoBetterValues data into src/app/data. Usage: node scripts/sync-nbv.mjs <path-to-NeoBetterValues>
// Descriptions are adapted to Pure Core prose by hand, so the script only reports gaps in them.
// The upstream JavaScript is evaluated in a vm context, which is not a security boundary: run on a reviewed checkout only.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import vm from 'node:vm';

const upstream = process.argv[2];
if (!upstream) {
  console.error('Usage: node scripts/sync-nbv.mjs <path-to-NeoBetterValues>');
  process.exit(1);
}

const DATA = 'src/app/data';
const ICONS = 'public/icons';
const read = (path) => readFileSync(path, 'utf8');

const context = vm.createContext({});
context.window = context;
vm.runInContext(
  `${read(join(upstream, 'data.js'))}\n${read(join(upstream, 'translations.js'))}\n` +
    'this.nbv = {categories: categoryValues, ideologies, names: TRANSLATIONS.en.values};',
  context,
);
const {categories, ideologies, names} = context.nbv;

const dataPath = `${DATA}/nbv-data.ts`;
let data = read(dataPath);

function arrayBlock(source, name) {
  const declaration = source.indexOf(`const ${name}`);
  const start = source.indexOf('= [', declaration) + 2;
  const end = source.indexOf('\n];', start) + 2;
  if (declaration < 0 || start < 2 || end < 2) throw new Error(`Cannot locate ${name}`);
  return {start, end, value: vm.runInNewContext(source.slice(start, end))};
}

const quote = (text) =>
  text.includes("'") ? JSON.stringify(text) : `'${text.replaceAll('\\', '\\\\')}'`;

const categoryNames = Object.keys(categories);
const groups = arrayBlock(data, 'NBV_IDEOLOGY_GROUPS').value;
const oldValues = arrayBlock(data, 'NBV_VALUE_TUPLES').value;
const oldIdeologies = arrayBlock(data, 'NBV_IDEOLOGY_TUPLES').value;

const categoryOf = new Map();
for (const [category, keys] of Object.entries(categories)) {
  for (const key of keys) categoryOf.set(key, categoryNames.indexOf(category));
}

function iconFile(iconKey) {
  return ['svg', 'png'].map((ext) => `${iconKey}.${ext}`).find((file) => existsSync(`${ICONS}/${file}`));
}

function registeredIcon(key) {
  const iconKey = `nbv_${key.toLowerCase()}`;
  return iconFile(iconKey) ? iconKey : undefined;
}

// Existing order is preserved so ideology fingerprints stay stable across syncs.
const knownValues = new Set(oldValues.map(([key]) => key));
const addedValues = [...categoryOf.keys()].filter((key) => !knownValues.has(key));
const removedValues = oldValues.map(([key]) => key).filter((key) => !categoryOf.has(key));
const values = [
  ...oldValues.filter(([key]) => categoryOf.has(key)),
  ...addedValues.map((key) => [key, undefined, `nbv_${key}`]),
].map(([key, , iconKey]) => [key, categoryOf.get(key), iconKey ?? registeredIcon(key)]);
const indexOf = new Map(values.map(([key], index) => [key, index]));

function ideologyKeys(name) {
  const entry = ideologies[name];
  return categoryNames.flatMap((category) => [entry[category] ?? []].flat());
}

function ideologyTuple(name, previous) {
  const entry = ideologies[name];
  const group = groups.indexOf(entry.group);
  if (group < 0) throw new Error(`Unknown group "${entry.group}" for ${name}`);
  const wanted = new Set(ideologyKeys(name));
  const unknown = [...wanted].filter((key) => !indexOf.has(key));
  if (unknown.length) throw new Error(`Unknown values for ${name}: ${unknown.join(', ')}`);
  const kept = (previous?.[3] ?? [])
    .map((index) => oldValues[index][0])
    .filter((key) => wanted.has(key));
  const ordered = [...new Set([...kept, ...wanted])];
  const tuple = [name, group, entry.color.slice(0, 7).toLowerCase(), ordered.map((key) => indexOf.get(key))];
  if (previous?.[4]) tuple.push(previous[4]);
  return tuple;
}

const knownIdeologies = new Set(oldIdeologies.map(([name]) => name));
const addedIdeologies = Object.keys(ideologies).filter((name) => !knownIdeologies.has(name));
const removedIdeologies = [...knownIdeologies].filter((name) => !ideologies[name]);
const ideologyTuples = [
  ...oldIdeologies.filter(([name]) => ideologies[name]).map((tuple) => ideologyTuple(tuple[0], tuple)),
  ...addedIdeologies.map((name) => ideologyTuple(name)),
];

function replaceArray(name, rows) {
  const {start, end} = arrayBlock(data, name);
  data = `${data.slice(0, start)}[\n${rows.map((row) => `  ${row},`).join('\n')}\n]${data.slice(end)}`;
}

replaceArray(
  'NBV_VALUE_TUPLES',
  values.map(([key, category, iconKey]) =>
    `[${[quote(key), category, ...(iconKey ? [quote(iconKey)] : [])].join(', ')}]`,
  ),
);
replaceArray(
  'NBV_IDEOLOGY_TUPLES',
  ideologyTuples.map(([name, group, color, indices, iconKey]) =>
    `[${[quote(name), group, quote(color), `[${indices.join(', ')}]`, ...(iconKey ? [quote(iconKey)] : [])].join(', ')}]`,
  ),
);
data = data
  .replace(/Exact \d+ values/, `Exact ${values.length} values`)
  .replace(/Exact \d+ ideologies/, `Exact ${ideologyTuples.length} ideologies`);
writeFileSync(dataPath, data);

const translationsPath = `${DATA}/nbv-value-translations.ts`;
let translations = read(translationsPath);
const namesStart = translations.indexOf('NBV_VALUE_NAMES');
const namesEnd = translations.indexOf('\n};', namesStart);
let nameBlock = translations.slice(namesStart, namesEnd);
for (const key of removedValues) {
  nameBlock = nameBlock.replace(new RegExp(`\\n  '?${key}'?: .*`), '');
  translations = translations.replace(new RegExp(`\\n  '?${key}'?: 'A.*`), '');
}
for (const key of categoryOf.keys()) {
  if (!names[key]) continue;
  const line = `\n  ${key}: ${quote(names[key])},`;
  const pattern = new RegExp(`\\n  '?${key}'?: .*`);
  nameBlock = pattern.test(nameBlock) ? nameBlock.replace(pattern, () => line) : nameBlock + line;
}
translations =
  translations.slice(0, namesStart) +
  nameBlock +
  translations.slice(translations.indexOf('\n};', namesStart));
translations = translations.replace(/all \d+ NeoBetterValues/, `all ${values.length} NeoBetterValues`);
writeFileSync(translationsPath, translations);

const emblemsPath = `${DATA}/emblems.ts`;
let emblems = read(emblemsPath);
for (const key of removedValues) {
  emblems = emblems.replace(new RegExp(`\\n  nbv_${key}: nbv\\(.*`), '');
}
for (const [key, , iconKey] of values) {
  if (!iconKey || !names[key]) continue;
  const line = `\n  ${iconKey}: nbv(${quote(iconKey)}, ${quote(names[key])}, ${quote(`NeoBetterValues ${names[key]} Medallion`)}, ${quote(iconFile(iconKey) ?? `${iconKey}.svg`)}),`;
  const pattern = new RegExp(`\\n  ${iconKey}: nbv\\(.*`);
  if (pattern.test(emblems)) emblems = emblems.replace(pattern, () => line);
  else emblems = emblems.replace('\n  nbv_na: {', () => `${line}\n  nbv_na: {`);
}
writeFileSync(emblemsPath, emblems);

const descriptions = read(translationsPath).split('NBV_VALUE_DESCRIPTIONS')[1];
const ideologyDescriptions = ['a', 'b']
  .map((part) => read(`${DATA}/nbv-ideology-descriptions-${part}.ts`))
  .join('\n');

console.log({
  addedValues,
  removedValues,
  addedIdeologies,
  removedIdeologies,
  valuesMissingDescription: [...categoryOf.keys()].filter(
    (key) => !new RegExp(`\\n  '?${key}'?: `).test(descriptions),
  ),
  ideologiesMissingDescription: Object.keys(ideologies).filter(
    (name) => !ideologyDescriptions.includes(`${quote(name)}:`) && !ideologyDescriptions.includes(`\n  ${name}:`),
  ),
  missingIcons: values
    .filter(([, , iconKey]) => iconKey && !iconFile(iconKey))
    .map(([key]) => key),
});
