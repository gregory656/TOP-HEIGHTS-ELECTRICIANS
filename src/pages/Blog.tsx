import { articleIntro } from '../../backend/functions/src/articleContent';
import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Alert, Box, Button, Card, CardContent, CardMedia, Chip, Container, Grid, Pagination, Stack, Typography } from '@mui/material';
import { subscribePosts, type BlogPost } from '../services/contentService';
import BlogArticle from '../components/BlogArticle';
import PageMeta from '../components/PageMeta';
import Footer from '../components/Footer';
import { publicAsset } from '../utils/publicAsset';
import { firebaseAuthConfigured } from '../services/firebase';
import { starterGuides } from '../data/starterGuides';
import { useAuth } from '../hooks/useAuth';

export default function Blog() {
  const { user } = useAuth();
  const { slug } = useParams();
  const [posts, setPosts] = useState<BlogPost[] | null>(() => firebaseAuthConfigured ? null : starterGuides);
  const [category, setCategory] = useState('All topics');
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!firebaseAuthConfigured) return;
    return subscribePosts(items => {
      setPosts(items);
    }, () => { setError('Articles could not be loaded. Please reload or contact the shop.'); setPosts([]); });
  }, []);
  const post = posts?.find(p => p.slug === slug);
  const categories = ['All topics', ...new Set((posts || []).map(item => item.category).filter(Boolean))];
  const visiblePosts = (posts || []).filter(item => category === 'All topics' || item.category === category);
  const totalPages = Math.ceil(visiblePosts.length / 12);
  const page = Math.min(currentPage, Math.max(1, totalPages));
  const paginatedPosts = visiblePosts.slice((page - 1) * 12, page * 12);
  const readTime = (item: BlogPost) => Math.max(1, Math.ceil(`${item.title} ${item.excerpt} ${item.summary} ${item.content}`.trim().split(/\s+/).length / 220));
  return <Box className={`old-blog ${slug ? 'has-blog-article' : ''}`}><Container maxWidth="lg" className="old-blog-column" sx={{ py: { xs: 3, md: 4 } }}>
    <PageMeta title={post ? post.seoTitle || post.title : slug ? 'Article unavailable' : 'Blog'} description={post ? post.seoDescription || post.excerpt : 'Electrical and solar news, advice and updates from Top Heights Electricals.'} path={slug ? `/blog/${slug}` : '/blog'} image={post?.image} article={!!post} noindex={!!slug && posts !== null && !post} />
    <Box component="nav" aria-label="Breadcrumb" className="old-breadcrumb"><RouterLink to="/">Home</RouterLink><span aria-hidden="true">›</span>{slug ? <><RouterLink to="/blog">Blog</RouterLink><span aria-hidden="true">›</span><span>{post?.title || 'Article unavailable'}</span></> : <span>Blog</span>}</Box>
    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
    {user?.role === 'admin' && <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}><Button component={RouterLink} to="/admin?tab=blog" variant="outlined">Manage blog</Button></Box>}
    {!posts ? <Typography>Loading articles…</Typography> : <>
      {slug ? post ? <BlogArticle post={post} /> : <><Typography variant="h4" component="h1">Article unavailable</Typography><Typography sx={{ my: 2 }}>This article has not been published or is no longer available.</Typography></> : <>
      <Box className="old-blog-header"><Typography component="h1" variant="h1" sx={{ mb: 2 }}>Solar and electrical guides</Typography><Typography color="text.secondary" sx={{ mb: 3, maxWidth: 680 }}>Useful ideas for solar, electrical safety and the choices that make energy work better in your home or business.</Typography></Box>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 4 }} aria-label="Filter articles by topic">{categories.map(item => <Chip key={item} label={item} clickable color={category === item ? 'primary' : 'default'} variant={category === item ? 'filled' : 'outlined'} onClick={() => { setCategory(item); setCurrentPage(1); }} aria-pressed={category === item}/>)}</Box>
      {posts.length === 0 && <Typography>New articles will appear here when they are published.</Typography>}
      {posts.length>0 && visiblePosts.length===0 && <Typography>No articles are published for this topic yet.</Typography>}
      <Grid container spacing={3}>{paginatedPosts.map(p => <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4 }}><Card className="blog-story-card" sx={{ height:'100%', display:'flex',flexDirection:'column',position:'relative' }}>
        {p.image ? <CardMedia component="img" image={publicAsset(p.image)} alt="" height={230} loading="lazy" decoding="async" sx={{ objectFit:'cover' }} /> : <Box className="blog-card-cover">{p.mediaType === 'video' ? 'WATCH & LEARN' : 'THE SOLAR JOURNAL'}</Box>}
        <CardContent sx={{ display:'flex', flexDirection:'column', flex:1, p:3 }}><Typography variant="overline">{p.category} / {p.publishedDate} / {readTime(p)} min read</Typography><Typography variant="h5" component="h2" sx={{ my:1.5 }}><RouterLink className="blog-card-link" to={`/blog/${p.slug}`}>{p.title}</RouterLink></Typography><Typography className="blog-card-excerpt" color="text.secondary">{articleIntro(p.title,p.excerpt,p.content,p.summary)}</Typography><Typography sx={{ mt:'auto',pt:3,color:'primary.main',fontWeight:700 }} aria-hidden="true">Read the guide ↗</Typography></CardContent>
      </Card></Grid>)}</Grid>
      {totalPages > 1 && <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}><Pagination aria-label="Blog pages" count={totalPages} page={page} onChange={(_, value) => setCurrentPage(value)} color="primary" siblingCount={0} /></Box>}
      </>}
    </>}
    {post && posts && posts.filter(item=>item.id!==post.id).length > 0 && <Box sx={{ mt:7,pt:4,borderTop:1,borderColor:'divider' }}><Typography variant="h4" component="h2" sx={{ mb:2 }}>Keep exploring</Typography><Stack direction={{ xs:'column',sm:'row' }} gap={2}>{posts.filter(item=>item.id!==post.id).slice(0,3).map(item=><Button key={item.id} component={RouterLink} to={'/blog/'+item.slug} variant="outlined" sx={{ flex:1,p:2,textAlign:'left' }}>{item.title}</Button>)}</Stack></Box>}
    {slug && <Button component={RouterLink} to="/blog" sx={{ mt: 4 }}>Back to articles</Button>}
  </Container><Footer /></Box>;
}
