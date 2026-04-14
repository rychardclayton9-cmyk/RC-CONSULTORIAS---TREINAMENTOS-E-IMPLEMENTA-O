import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

html = html.replace(/bg-dark-900/g, 'bg-sky-50');
html = html.replace(/bg-dark-800/g, 'bg-sky-100');
html = html.replace(/bg-dark-700/g, 'bg-sky-200');
html = html.replace(/text-dark-900/g, 'text-white-temp');
html = html.replace(/text-white/g, 'text-slate-900');
html = html.replace(/text-white-temp/g, 'text-white');
html = html.replace(/text-gray-300/g, 'text-slate-700');
html = html.replace(/text-gray-400/g, 'text-slate-600');
html = html.replace(/text-gray-500/g, 'text-slate-500');
html = html.replace(/text-gray-600/g, 'text-slate-400');
html = html.replace(/border-gray-700/g, 'border-sky-200');
html = html.replace(/border-gray-800/g, 'border-sky-300');
html = html.replace(/border-gray-600/g, 'border-sky-400');
html = html.replace(/bg-black/g, 'bg-sky-50');
html = html.replace(/text-gold-500/g, 'text-sky-500');
html = html.replace(/text-gold-400/g, 'text-sky-600');
html = html.replace(/bg-gold-500/g, 'bg-sky-500');
html = html.replace(/bg-gold-600/g, 'bg-sky-600');
html = html.replace(/border-gold-500/g, 'border-sky-500');
html = html.replace(/shadow-gold-500/g, 'shadow-sky-500');
html = html.replace(/from-dark-900/g, 'from-sky-50');
html = html.replace(/via-dark-900/g, 'via-sky-50');
html = html.replace(/from-dark-800/g, 'from-sky-100');
html = html.replace(/to-dark-700/g, 'to-sky-200');

// Fix the green button text which became slate-900
html = html.replace(/bg-green-500 hover:bg-green-600 text-slate-900/g, 'bg-green-500 hover:bg-green-600 text-white');

fs.writeFileSync('index.html', html);
