import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import { ArrowForward, WhatsApp } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import type { BlogPost } from '../services/contentService';
import { publicAsset } from '../utils/publicAsset';
import { videoUrl } from '../utils/videoUrl';
import { articleBlocks, articleIntro } from '../../backend/functions/src/articleContent';
import ExternalVideo from './ExternalVideo';
export default function BlogArticle({ post }: { post: BlogPost }) {
  const safeEmbed = videoUrl(post.videoUrl || '');
  const blocks = articleBlocks(post.content,post.title);
  const headings = blocks.filter(block => block.type === 'heading');
  const minutes = Math.max(1,Math.ceil(post.content.split(/\s+/).length/220));
  return <Box component="article" className="reading-article">
    <Box className="reading-header"><Button component={Link} to="/blog" sx={{ mb: 2 }}>Back to Blog</Button><Stack direction="row" gap={1} flexWrap="wrap" alignItems="center"><Chip size="small" label={post.category} /><Typography variant="body2" color="text.secondary">{post.publishedDate} / {minutes} min read</Typography></Stack>
      <Typography component="h1" className="reading-title">{post.title}</Typography><Typography className="reading-deck" color="text.secondary">{articleIntro(post.title,post.excerpt,post.content,post.summary)}</Typography><Typography variant="body2" sx={{ mt: 2 }}>By {post.author}</Typography>
    </Box>
    {post.mediaType === 'video' && safeEmbed ? <ExternalVideo key={safeEmbed} src={safeEmbed} title={post.title} /> : post.mediaType !== 'video' && post.image ? <Box component="img" className="reading-image" src={publicAsset(post.image)} alt={post.title} decoding="async" /> : null}
    <Box className="reading-layout"><Box className="reading-body">
      {post.summary && <Box className="reading-summary"><Typography variant="overline">AT A GLANCE</Typography><Typography>{post.summary}</Typography></Box>}
      {blocks.map((block,index) => block.type === 'heading' ? <Typography key={block.id} id={block.id} component="h2">{block.text}</Typography> : block.type === 'list' ? <Box key={index} component={block.ordered ? 'ol' : 'ul'} start={block.ordered ? block.start : undefined}>{block.items?.map((item,i)=><li key={i}>{item}</li>)}</Box> : <Typography key={index} component="p">{block.text}</Typography>)}
      <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 4 }}>{(post.tags || []).map(tag => <Chip key={tag} label={tag} size="small" />)}</Stack>
    </Box><Box component="aside" className="reading-aside">{headings.length > 1 && <Box component="nav" aria-label="On this page"><Typography variant="overline">ON THIS PAGE</Typography>{headings.map(heading=><a key={heading.id} href={'#'+heading.id}>{heading.text}</a>)}</Box>}<Box className="reading-advice"><Typography variant="h6">Planning a solar system?</Typography><Typography variant="body2">Compare the options with a team that designs around your energy needs.</Typography><Button component={Link} to="/services/home-solar" endIcon={<ArrowForward />}>Home solar installation</Button><Button component={Link} to="/services/battery-backup" endIcon={<ArrowForward />}>Battery backup</Button></Box></Box></Box>
    <Box className="reading-next"><Typography variant="overline">FROM READING TO PLANNING</Typography><Typography variant="h4" component="h2">Find the right system for your needs.</Typography><Typography>Talk through your site, equipment and energy goals with the Top Heights team.</Typography><Stack direction={{ xs:'column', sm:'row' }} gap={1.5} sx={{ mt:2 }}><Button component="a" href={'https://wa.me/254711343412?text='+encodeURIComponent('Hello Top Heights, I read '+post.title+' and would like advice about solar.')} target="_blank" rel="noreferrer" variant="contained" startIcon={<WhatsApp />}>Ask a specialist</Button><Button component={Link} to="/services" endIcon={<ArrowForward />}>Solar installers in Kenya</Button></Stack></Box>
  </Box>;
}
