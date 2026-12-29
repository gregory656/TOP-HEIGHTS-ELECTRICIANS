import { Box, Typography } from '@mui/material';
import { articleBlocks } from '../../backend/functions/src/articleContent';

/** Display plain text safely; preserve paragraphs and recognise pasted checklist sections. */
export default function ProductDescription({ text }: { text: string }) {
  const formatted = text
    .replace(/\r\n?/g, '\n')
    .replace(/\s*(Key Features|What Can It Power\?|Ideal Applications|Why Choose Top Heights Electricals(?: & Solar)?\?)\s*/gi, '\n\n## $1\n\n')
    .replace(/\s*[✓✔]\s*/g, '\n- ');
  const blocks = articleBlocks(formatted);
  return <Box sx={{ maxWidth: '68ch', overflowWrap: 'anywhere', color: 'text.secondary', fontSize: '1rem', lineHeight: 1.85, '& p': { mb: 2.5, whiteSpace: 'pre-line' }, '& ul, & ol': { pl: 3, my: 2.5 }, '& li': { pl: .5, mb: 1 }, '& li::marker': { color: 'primary.main' } }}>
    {blocks.map((block, index) => block.type === 'heading'
      ? <Typography key={index} component="h3" variant="h6" sx={{ mt: 3.5, mb: 1.5, color: 'text.primary' }}>{block.text}</Typography>
      : block.type === 'list'
        ? <Box key={index} component={block.ordered ? 'ol' : 'ul'}>{block.items?.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</Box>
        : <Typography key={index} component="p" sx={{ fontSize: 'inherit', lineHeight: 'inherit' }}>{block.text}</Typography>)}
  </Box>;
}
