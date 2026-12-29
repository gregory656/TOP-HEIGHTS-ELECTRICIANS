export type ArticleBlock = { type: 'heading' | 'paragraph' | 'list'; text: string; id?: string; items?: string[]; ordered?: boolean; start?: number };
export function articleBlocks(content: string, title = ''): ArticleBlock[] {
  const lines = content.replace(/\r\n?/g, '\n').split('\n');
  const blocks: ArticleBlock[] = [];
  const heading = (line: string, index: number) => /^#{1,4}\s+/.test(line) || (line.length <= 110 && (/[?:]$/.test(line) || (/^\d+[.)]\s+[A-Z]/.test(line) && !/^\d+[.)]\s+/.test(lines[index + 1]?.trim() || '') && !/[.!?]$/.test(line))));
  for (let i = 0; i < lines.length;) {
    const line = lines[i].trim();
    if (!line || (title && i < 3 && line.replace(/^#{1,4}\s+/, '').trim().toLowerCase() === title.trim().toLowerCase())) { i++; continue; }
    if (heading(line,i)) {
      const text = line.replace(/^#{1,4}\s+/, '').replace(/\*\*/g, '');
      blocks.push({ type: 'heading', text, id: `section-${blocks.length}-${text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}` }); i++; continue;
    }
    if (/^(?:[-*•]|\d+[.)])\s+/.test(line)) {
      const ordered = /^\d/.test(line), start = ordered ? Number(line.match(/^\d+/)![0]) : undefined, items: string[] = [];
      while(i < lines.length && (ordered ? /^\d+[.)]\s+/ : /^[-*•]\s+/).test(lines[i].trim())) items.push(lines[i++].trim().replace(/^(?:[-*•]|\d+[.)])\s+/,''));
      blocks.push({ type:'list', text:items.join(' '),items,ordered,start });continue;
    }
    const paragraph: string[] = [line];i++;
    while(i < lines.length && lines[i].trim() && !heading(lines[i].trim(),i) && !/^(?:[-*•]|\d+[.)])\s+/.test(lines[i].trim())) paragraph.push(lines[i++].trim());
    blocks.push({type:'paragraph',text:paragraph.join('\n')});
  }
  return blocks;
}

export function articleIntro(title: string, excerpt: string, content: string, summary = '') {
  const normalized = (text: string) => text.toLowerCase().replace(/\s+/g,' ').trim();
  let text = summary.trim() || excerpt.trim();
  if (!text || normalized(text).startsWith(normalized(title))) text = articleBlocks(content).find(block=>block.type === 'paragraph' && block.text.length > 40 && !normalized(block.text).startsWith(normalized(title)) && !/^by\s/i.test(block.text))?.text || text;
  text = text.replace(/\s+/g,' ').trim();
  if (text.length <= 260) return text;
  const end = text.slice(0,257).lastIndexOf(' ');
  return text.slice(0,end > 150 ? end : 257).trimEnd()+'...';
}
