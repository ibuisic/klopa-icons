// Checks every icon, then updates icons.json, the list in index.html and the
// number of icons in both pages. Run with: node build.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const write = (path, text) => writeFileSync(new URL(path, import.meta.url), text);

const rules = [
    [/^<svg role="img" xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 120 120">/, 'must start like template.svg, with the 120 x 120 view box'],
    [/<!-- Copyright \d{4} Ivan Buišić\. CC BY-NC 4\.0/, 'has no license line'],
    [/<title>[^<]+<\/title>/, 'has no title'],
    [/<g stroke="#2b1b14" stroke-width="4\.5"/, 'does not have the shared outline'],
    [/rx="3\.2" ry="4\.2"/, 'has no face'],
];
const forbidden = /<(script|style|image|text|foreignObject|use|linearGradient|radialGradient|filter)\b|\son\w+=|href=/i;

const problems = [];
const icons = readdirSync(new URL('icons/', import.meta.url))
    .filter((file) => file.endsWith('.svg'))
    .sort()
    .map((file) => {
        const svg = read(`icons/${file}`);
        const title = svg.match(/<title>([^<]+)<\/title>/)?.[1] ?? '';

        if (!/^[a-z0-9]+(-[a-z0-9]+)*\.svg$/.test(file)) problems.push(`${file}: use small letters, numbers and hyphens in the name`);
        for (const [rule, message] of rules) if (!rule.test(svg)) problems.push(`${file}: ${message}`);
        if (forbidden.test(svg)) problems.push(`${file}: use only plain shapes, without text, scripts, images, gradients or links`);
        if (title === 'Name of the dish') problems.push(`${file}: change the title`);
        if (svg.length > 4000) problems.push(`${file}: is over 4 KB, make the drawing simpler`);

        return { name: file.slice(0, -4), title };
    });

for (const { title } of icons.filter((icon, i) => icons.findIndex((other) => other.title === icon.title) !== i)) {
    problems.push(`"${title}": two icons have this title`);
}

if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
}

const plain = (title) => title.replaceAll('&amp;', '&');
const cards = icons.map(({ name, title }) => `    <li><a href="icons/${name}.svg" download><img src="icons/${name}.svg" width="96" height="96" alt="" loading="lazy">${title}</a></li>`);

write('icons.json', JSON.stringify(icons.map(({ name, title }) => ({ name, title: plain(title) })), null, 2) + '\n');
write('index.html', read('index.html')
    .replace(/<ul>[\s\S]*<\/ul>/, () => `<ul>\n${cards.join('\n')}\n</ul>`)
    .replace(/\d+ SVG icons/g, `${icons.length} SVG icons`));
write('README.md', read('README.md').replace(/\d+ friendly SVG icons/, `${icons.length} friendly SVG icons`));
console.log(`${icons.length} icons are fine.`);
