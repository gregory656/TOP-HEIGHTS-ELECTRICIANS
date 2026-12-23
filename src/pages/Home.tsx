import React, { useEffect, useState } from 'react';
import { Avatar, Box, Button, Container, Typography } from '@mui/material';
import { ArrowForward, ArrowOutward, BatteryChargingFull, SolarPower, WhatsApp, WbSunny } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import PageMeta from '../components/PageMeta';
import { publicAsset } from '../utils/publicAsset';
import { ProjectGallery } from '../components/SolarExperiences';
import { subscribePosts, type BlogPost } from '../services/contentService';

const services = [
  { title: 'Residential solar', description: 'Thoughtful Systems built around the rhythm of your home, from everyday appliances to backup priorities.', icon: <SolarPower />, image: '/solarpeople.jpg', href: '/services' },
  { title: 'Business & farm', description: 'Practical Energy planning for shops, offices, farms and growing operations.', icon: <WbSunny />, image: '/solafarm.jpg', href: '/services' },
  { title: 'Battery backup', description: 'Keep the Essentials running with storage and backup designed around your loads.', icon: <BatteryChargingFull />, image: '/leadacidbatteries.jpeg', href: '/services' },
];

const Home: React.FC = () => {
  const { products, loading, error } = useProducts();
  const featuredProducts = products.filter(product => product.featured).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 6);
  const categories = [...new Set(products.map(product => product.category).filter(Boolean))].sort();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  useEffect(() => subscribePosts(items => setPosts(items.slice(0, 3)), () => setPosts([])), []);

  return <Box component="main" className="showroom-home product-first-home">
    <PageMeta title="Solar energy systems designed around you" description="Explore solar, battery backup and energy solutions from Top Heights Solar in Kenya. Plan a system around your home, business or farm." path="/" />

    <section className="hero-showroom">
      <img className="hero-image" src={publicAsset('/solarpeople.jpg')} alt="Solar technicians working on a rooftop installation" />
      <div className="hero-scrim" />
      <div className="hero-grid-texture" />
      <Container maxWidth="xl" className="hero-content">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="hero-copy">
          <div className="hero-kicker"><span className="sun-pulse">☼</span> SOLAR, DESIGNED FOR KENYA</div>
          <Typography component="h1">Solar equipment.<br /><em>Expert installation.</em></Typography>
          <Typography className="hero-subtitle">Shop solar and electrical products for your home or business. Get help choosing, installing and maintaining the right system.</Typography>
          <div className="hero-actions">
            <Button className="hero-primary" variant="contained" endIcon={<ArrowOutward />} component={Link} to="/shop">Shop products</Button>
            <Button className="hero-secondary" onClick={() => window.dispatchEvent(new Event('open-quote-wizard'))} endIcon={<ArrowForward />}>Request installation</Button>
          </div>
          <div className="hero-assurance"><span><i />Professional assessment</span><span><i />Thoughtful system design</span></div>
        </motion.div>
        <motion.div className="hero-image-caption" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .4, duration: .6 }}><span className="caption-rule" /><span>BUILT AROUND<br />YOUR EVERYDAY</span></motion.div>
      </Container>
      <div className="hero-bottom-line"><span>NAIROBI · KENYA</span><span>01 / ENERGY, REIMAGINED</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="featured-shop-section section-wrap" aria-labelledby="featured-products-heading">
      <div className="featured-shop-heading"><div className="section-heading"><span className="eyebrow">CHOSEN FOR YOUR NEXT PROJECT</span><Typography id="featured-products-heading" variant="h2">Featured products.</Typography><Typography>Explore equipment selected by our team. Open a product for prices, specifications and ordering.</Typography></div><Button component={Link} to="/shop" endIcon={<ArrowForward />}>View all products</Button></div>
      {loading ? <Typography role="status">Loading featured products…</Typography> : error ? <Typography role="status">Products are temporarily unavailable. Please visit the shop or contact our team.</Typography> : featuredProducts.length ? <div className="featured-products">{featuredProducts.map(product => <ProductCard key={product.id} product={product} />)}</div> : <Typography>Explore our shop for the current range, or ask our team for a recommendation.</Typography>}
    </section>

    {categories.length > 0 && <section className="home-categories section-wrap" aria-labelledby="home-categories-heading"><div className="section-heading"><span className="eyebrow">FIND WHAT YOU NEED</span><Typography id="home-categories-heading" variant="h2">Shop by category.</Typography></div><div className="home-category-links">{categories.map(category => <Link key={category} to={'/shop?category='+encodeURIComponent(category)}><span>{category}</span><ArrowOutward /></Link>)}</div></section>}

    <section className="solutions-section section-wrap"><div className="solutions-intro"><div className="section-heading"><span className="eyebrow">SOLAR, WITH INTENTION</span><Typography variant="h2">Your energy has a different story.</Typography><Typography>Our job is to understand it, then help you find the right way forward.</Typography></div><Button component={Link} to="/services" endIcon={<ArrowForward />}>Explore all solutions</Button></div><div className="solution-grid">{services.map((service, index) => <Link to={service.href} key={service.title} className={`solution-card solution-card-${index + 1}`}><div className="solution-image-wrap"><img src={publicAsset(service.image)} alt="" /><span className="solution-number">0{index + 1}</span></div><div className="solution-card-content"><Avatar>{service.icon}</Avatar><div><Typography variant="h5">{service.title}</Typography><Typography variant="body2">{service.description}</Typography></div><ArrowOutward className="solution-arrow" /></div></Link>)}</div></section>

    <ProjectGallery />
    <section className="home-blog-section section-wrap" aria-labelledby="home-blog-heading"><div className="featured-shop-heading"><div className="section-heading"><span className="eyebrow">ENERGY, IN PLAIN LANGUAGE</span><Typography id="home-blog-heading" variant="h2">From the Blog.</Typography><Typography>Practical advice for choosing and using solar and electrical equipment.</Typography></div><Button component={Link} to="/blog" endIcon={<ArrowForward />}>All articles</Button></div>{posts.length > 0 && <div className="home-blog-grid">{posts.map(post => <Link key={post.id} to={'/blog/'+post.slug} className="home-blog-card">{post.image && <img src={publicAsset(post.image)} alt="" loading="lazy" />}<div><Typography variant="overline">{post.category}</Typography><Typography component="h3" variant="h5">{post.title}</Typography><span>Read article ↗</span></div></Link>)}</div>}</section>

    <section className="closing-cta"><Container maxWidth="xl"><div className="closing-inner"><div><span className="eyebrow light">LET’S MAKE A PLAN</span><Typography variant="h2">Let’s design energy<br />around your life.</Typography><Typography>Tell us what you need. We’ll help you take the next step.</Typography></div><div className="closing-actions"><Button variant="contained" onClick={() => window.dispatchEvent(new Event('open-quote-wizard'))} endIcon={<ArrowOutward />}>Start a solar quote</Button><Button component="a" href="https://wa.me/254711343412?text=Hello%20Top%20Heights%20Solar%2C%20I%27d%20like%20to%20talk%20about%20solar." target="_blank" rel="noreferrer" startIcon={<WhatsApp />}>Talk on WhatsApp</Button></div><div className="closing-spark">☼</div></div></Container></section>
    <Footer />
  </Box>;
};

export default Home;
