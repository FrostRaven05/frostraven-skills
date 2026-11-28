import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { getVisualCss } from '../assets/theme.mjs';
import { writeComponentPackage } from '../scripts/component-package.mjs';

const destination = process.argv[2];
if (!destination) throw new Error('请提供输出目录');
const tokens = [
  { word: '春', query: 1, key: 1, value: 2 },
  { word: '雨', query: -1, key: -1, value: 8 },
];

function attentionRow(query) {
  // The key dimension is one, so the usual scaling factor is one.
  const scores = tokens.map(token => query * token.key);
  const exponentials = scores.map(score => Math.exp(score - Math.max(...scores)));
  const sum = exponentials.reduce((a, b) => a + b, 0);
  const weights = exponentials.map(value => value / sum);
  const output = weights.reduce((total, weight, index) => total + weight * tokens[index].value, 0);
  return { scores, weights, output };
}

const title = '一个词怎样汇合两个位置的信息？';
const caption = '两个位置读到相同的值，查询与键的匹配程度决定各取多少。';
const rows = tokens.map(({ query }) => attentionRow(query));
function diagram(row, index) {
  const results = tokens.map((token, column) => {
    const weight = row.weights[column];
    return '<tr><th>' + token.word + '</th><td>' + token.key + '</td><td>' + row.scores[column] +
      '</td><td><meter min="0" max="1" value="' + weight + '"></meter> ' + (100 * weight).toFixed(1) +
      '%</td><td>' + token.value + '</td></tr>';
  }).join('');
  const contributions = tokens.map((token, column) => row.weights[column].toFixed(3) + ' × ' + token.value);
  return '<section ' + (index ? 'hidden' : '') + '><h2>从「' + tokens[index].word + '」看两个位置</h2><p>查询 Q = ' +
    tokens[index].query + '。先与各位置的键 K 相乘，再用 softmax 把两项得分转成权重。</p>' +
    '<table><thead><tr><th>位置</th><th>键 K</th><th>得分</th><th>权重</th><th>值 V</th></tr></thead><tbody>' +
    results + '</tbody></table><p><strong>该位置的输出 ≈ ' + row.output.toFixed(2) + '</strong><br>' +
    contributions.join(' + ') + ' ≈ ' + row.output.toFixed(2) + '</p></section>';
}
const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><style>${getVisualCss()}
.fr-visual main{width:min(680px,calc(100% - 32px));margin:24px auto}.fr-card{padding:clamp(12px,3vw,24px)}
h2{font-size:1.14rem}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}
th,td{text-align:left;padding:6px 2px;border-bottom:1px solid var(--fr-line)}meter{width:clamp(20px,7vw,64px)}
.location,small{color:var(--fr-ink2)}button{min-width:56px}</style></head>
<body class="fr-visual"><main><p class="location">编码器层 › 多头自注意力 › 一个头的加权求和</p><h1>${title}</h1>
<p>选一个查询位置，看看它从「春」「雨」各取多少信息。</p>
<div class="fr-card"><div class="fr-buttons" role="group" aria-label="查询位置">${tokens.map((token, index) =>
  '<button type="button" aria-pressed="' + (index === 0) + '">' + token.word + '</button>').join('')}</div>
<div aria-live="polite">${rows.map(diagram).join('')}</div></div>
<p><small>教学算例直接给出投影后的 Q、K、V，键维度为 1，两个位置均可见。数值用于演示计算。</small></p></main>
<script>const buttons = Array.from(document.querySelectorAll('button'));
const panels = Array.from(document.querySelectorAll('section'));
buttons.forEach((button, index) => button.addEventListener('click', () => {
  buttons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
  panels.forEach((panel, i) => { panel.hidden = i !== index; });
}));</script></body></html>`;

const directory = resolve(destination);
mkdirSync(directory, { recursive: true });
const out = join(directory, 'attention.html');
writeFileSync(out, html);
writeComponentPackage(out, html, { title, description: caption, engine: 'custom', height: 590, parameters: {} });
