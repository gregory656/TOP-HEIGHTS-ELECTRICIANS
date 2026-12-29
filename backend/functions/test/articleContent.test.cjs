const {test}=require('node:test');const assert=require('node:assert/strict');
const {articleBlocks,articleIntro}=require('../lib/articleContent');const {renderPage}=require('../lib/seo');
test('article content supports explicit headings, legacy questions, paragraphs and lists without dropping text',()=>{
 const blocks=articleBlocks('Introduction.\n\n## Battery choices\nA paragraph with <script>alert(1)</script>.\n\nWhat is a battery?\n\nStored energy.\n\n- First option\n- Second option\n\n1. Longer life\n\nMore explanation.');
 assert.equal(blocks.filter(b=>b.type==='heading').length,3);assert.equal(blocks.find(b=>b.type==='list').items.length,2);assert.ok(blocks.some(b=>b.text.includes('<script>')));assert.ok(blocks.some(b=>b.text==='More explanation.'));
 const repeated=articleBlocks('## Same\n\n## Same');assert.notEqual(repeated[0].id,repeated[1].id);
});
test('server article HTML exposes meaningful headings and escapes content instead of executing HTML',()=>{
 const html=renderPage('<html><head></head><body><div id="root"></div></body></html>',{title:'Guide',slug:'guide',excerpt:'An introduction',content:'## Section\n\n<script>alert(1)</script>\n\n- Safe text',author:'Team',publishedDate:'2026-11-30'},'article','https://topheightselectricals.com',true);
 assert.match(html,/<h2 id="section-/);assert.match(html,/<ul><li>Safe text<\/li><\/ul>/);assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('<script>alert(1)</script>'));
});

test('article introductions avoid repeating a title/byline and truncate at a word boundary',()=>{
 const content='Battery guide\nBy Example\n\nIf you are planning a solar system, consider the appliances and backup duration you need.';
 assert.equal(articleIntro('Battery guide','Battery guide By Example',content),'If you are planning a solar system, consider the appliances and backup duration you need.');
 assert.equal(articleIntro('Guide','A concise introduction.',content),'A concise introduction.');
 assert.ok(articleIntro('Guide','word '.repeat(100),content).length<=260);
});

test('numbered sections followed immediately by prose become headings and repeated title is omitted',()=>{
 const blocks=articleBlocks('My guide\n\n3. Performance in Kenya\nThis section explains the topic.\n\n4. Choosing equipment\nMore useful guidance.', 'My guide');
 assert.equal(blocks[0].text,'3. Performance in Kenya');assert.equal(blocks[0].type,'heading');assert.equal(blocks[2].type,'heading');
 const list=articleBlocks('7. First item\n8. Second item');assert.equal(list[0].type,'list');assert.equal(list[0].start,7);
});
