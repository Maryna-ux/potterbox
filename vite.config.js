// A stylesheet in <head> keeps the page white until it arrives. At the end of <body> it lets the loading screen show first;
// the game's script still waits for it.
const styleLast = {
  name: 'style-last',
  transformIndexHtml: { order: 'post', handler(html) {
    const links = [];
    return html.replace(/\s*<link rel="stylesheet"[^>]*>/g, (l) => { links.push(l.trim()); return ''; }).replace('</body>', () => `  ${links.join('\n  ')}\n</body>`);
  } },
};
export default { plugins: [styleLast] };
