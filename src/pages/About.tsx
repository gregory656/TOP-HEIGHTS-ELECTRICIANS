import PublicPageMeta from '../components/PublicPageMeta';
import { Box, Button, Container, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { WhatsApp } from '@mui/icons-material';
import Footer from '../components/Footer';
import { publicAsset } from '../utils/publicAsset';

const values = [
  { title: 'Design first', description: 'We size systems from real energy needs before recommending panels, batteries, or inverters.' },
  { title: 'Clean installation', description: 'Every system is installed for safety, access, weather exposure, and long-term serviceability.' },
  { title: 'Reliable backup', description: 'We help clients choose practical storage so essential loads keep running when power is unstable.' },
];

export default function About() {
  return <Box className="old-about">
    <PublicPageMeta path="/about" />
    <Container maxWidth="lg" className="old-text-column">
      <Box component="nav" aria-label="Breadcrumb" className="old-breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><span>About</span></Box>
      <Typography component="h1" variant="h1">About Top Heights Solar</Typography>
      <Typography component="p" className="old-page-intro">We build solar systems that feel clear, dependable, and worth the investment.</Typography>
      <Box component="img" className="old-about-image" src={publicAsset('/images/stock/solar-roof-south-africa-stock.webp')} alt="Stock photo of solar panels on a corrugated metal roof in Nelspruit, South Africa" width={1000} height={750} />
      <Typography component="p">Top Heights Solar helps Kenyan homes and businesses move toward cleaner energy with practical system design, professional installation, and ongoing support. Our goal is simple: make solar easier to trust.</Typography>
      <Typography component="h2" variant="h2">What guides the work</Typography>
      <ul className="old-about-values">{values.map(value => <li key={value.title}><Typography component="h3" variant="h3">{value.title}</Typography><Typography component="p">{value.description}</Typography></li>)}</ul>
      <Box className="old-about-director"><Box component="img" src={publicAsset('/director.jpeg')} alt="Top Heights Solar director" /><Box><Typography component="h2" variant="h2">Led by hands-on project experience</Typography><Typography component="p">Founder John Gatehi leads Top Heights with a practical approach: understand the client, design the right system, install it neatly, and stay available after handover.</Typography></Box></Box>
      <Typography component="h2" variant="h2">Talk to our team</Typography>
      <Typography component="p">Call <a href="tel:+254711343412">+254 711 343 412</a> or ask us about your energy needs.</Typography>
      <Button component="a" href="https://wa.me/254711343412?text=Hello%20Top%20Heights%20Solar%2C%20I%20want%20to%20learn%20more." target="_blank" rel="noreferrer" variant="outlined" startIcon={<WhatsApp />}>Contact Top Heights</Button>
    </Container>
    <Footer />
  </Box>;
}
