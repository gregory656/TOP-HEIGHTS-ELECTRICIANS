import React, { useEffect, useState } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { ArrowForward, ArrowOutward, WhatsApp } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import PageMeta from '../components/PageMeta';
import { publicAsset } from '../utils/publicAsset';
import { ProjectGallery } from '../components/SolarExperiences';
import { services as serviceCatalog } from '../data/services';
import { subscribePosts, type BlogPost } from '../services/contentService';

const homeServices = serviceCatalog.filter(service => ['home-solar', 'commercial-solar', 'battery-backup'].includes(service.id));

const Home: React.FC = () => {
  const { products, loading, error } = useProducts();
  const featuredProducts = products.filter(product => product.featured).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 6);
  const categories = [...new Set(products.map(product => product.category).filter(Boolean))].sort();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  useEffect(() => subscribePosts(items => setPosts(items.slice(0, 3)), () => setPosts([])), []);

  return <Box component="main" className="showroom-home old-home">
    <PageMeta title="Solar energy systems designed around you" description="Explore solar, battery backup and energy solutions from Top Heights Solar in Kenya. Plan a system around your home, business or farm." path="/" />

    <Container maxWidth="lg" className="old-home-content">
      <section className="old-home-hero" aria-labelledby="home-heading">
        <div className="old-home-hero-copy">
          <Typography component="h1" id="home-heading" variant="h1">Solar equipment and expert installation</Typography>
          <Typography component="p">Explore solar power and electrical products for your home, business or farm.</Typography>
          <p className="old-home-phone">Call us: <a href="tel:+254711343412">+254 711 343 412</a></p>
          <div className="old-home-actions"><Button variant="contained" component={Link} to="/shop">Shop products</Button><Button variant="outlined" onClick={() => window.dispatchEvent(new Event('open-quote-wizard'))}>Request installation</Button></div>
        </div>
        <img className="old-home-hero-image" src={publicAsset('/images/stock/solar-installation-stock.webp')} alt="Stock photo of a worker installing a solar panel on a roof" width="1800" height="1350" fetchPriority="high" />
      </section>

      <section className="old-home-services" aria-labelledby="home-services-heading">
        <Typography component="h2" id="home-services-heading" variant="h2">Services</Typography>
        <div className="old-home-service-grid">{homeServices.map(service => <article key={service.id}>
          <img src={publicAsset(service.image)} alt={`Stock photo illustrating ${service.title.toLowerCase()}`} width={service.id === 'home-solar' || service.id === 'energy-audit' ? 1000 : service.id === 'solar-maintenance' ? 1800 : 1000} height={service.id === 'home-solar' || service.id === 'energy-audit' ? 667 : service.id === 'solar-maintenance' ? 1350 : 750} loading="lazy" />
          <Typography component="h3" variant="h3"><Link to={`/services/${service.id}`}>{service.title}</Link></Typography>
          <Typography component="p">{service.shortDescription}</Typography>
        </article>)}</div>
        <Link to="/services">View all services <ArrowForward fontSize="small" /></Link>
      </section>

      {categories.length > 0 && <section className="old-home-categories" aria-labelledby="home-categories-heading"><div className="old-home-section-heading"><Typography component="h2" id="home-categories-heading" variant="h2">Shop by category</Typography><Button component={Link} to="/shop">All products</Button></div><div className="old-home-category-grid">{categories.map(category => { const item = products.find(product => product.category === category); return <Link key={category} to={'/shop?category='+encodeURIComponent(category)}>{item && <img src={publicAsset(item.image)} alt={item.name} width="160" height="120" loading="lazy" />}<span>{category}</span><ArrowOutward /></Link>; })}</div></section>}

      <section className="old-home-products" aria-labelledby="featured-products-heading">
        <div className="old-home-section-heading"><Typography component="h2" id="featured-products-heading" variant="h2">Featured products</Typography><Button component={Link} to="/shop" endIcon={<ArrowForward />}>View all products</Button></div>
        {loading ? <Typography role="status">Loading featured products…</Typography> : error ? <Typography role="status">Products are temporarily unavailable. Please visit the shop or contact our team.</Typography> : featuredProducts.length ? <div className="featured-products">{featuredProducts.map(product => <ProductCard key={product.id} product={product} />)}</div> : <Typography>Explore our shop for the current range, or ask our team for a recommendation.</Typography>}
      </section>

      <ProjectGallery />

      <section className="old-home-blog" aria-labelledby="home-blog-heading"><div className="old-home-section-heading"><div><Typography component="h2" id="home-blog-heading" variant="h2">Latest blog posts</Typography><Typography component="p">Practical advice for choosing and using solar and electrical equipment.</Typography></div><Button component={Link} to="/blog">All articles</Button></div>{posts.length > 0 && <ul className="old-home-blog-list">{posts.map(post => <li key={post.id}><Link to={'/blog/'+post.slug}>{post.image && <img src={publicAsset(post.image)} alt="" width="120" height="80" loading="lazy" />}<span><strong>{post.title}</strong><small>{post.category}</small></span><ArrowForward /></Link></li>)}</ul>}</section>

      <section className="old-home-contact"><Typography component="h2" variant="h2">Planning a solar system?</Typography><Typography component="p">Tell us what you need and we’ll help you take the next step.</Typography><div><Button variant="outlined" onClick={() => window.dispatchEvent(new Event('open-quote-wizard'))}>Request a quote</Button><Button component="a" href="https://wa.me/254711343412?text=Hello%20Top%20Heights%20Solar%2C%20I%27d%20like%20to%20talk%20about%20solar." target="_blank" rel="noreferrer" startIcon={<WhatsApp />}>Talk on WhatsApp</Button></div></section>
    </Container>
    <Footer />
  </Box>;
};

export default Home;
