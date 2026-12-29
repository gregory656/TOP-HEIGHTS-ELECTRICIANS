import { Link as RouterLink, Link } from 'react-router-dom';
import { useState } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { WhatsApp } from '@mui/icons-material';
import { services } from '../data/services';
import type { Service } from '../data/services';
import ServiceDialog from '../components/ServiceDialog';
import Footer from '../components/Footer';
import PublicPageMeta from '../components/PublicPageMeta';

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleWhatsAppContact = () => {
    const message = 'I am interested in a solar energy system. Please provide more information.';
    window.open(`https://wa.me/254719637416?text=${encodeURIComponent(message)}`, '_blank');
  };

  return <Box className="old-text-page">
    <PublicPageMeta path="/services" />
    <Container maxWidth="lg" className="old-text-column">
      <Box component="nav" aria-label="Breadcrumb" className="old-breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><span>Services</span></Box>
      <Typography component="h1" variant="h1">Solar services in Kenya</Typography>
      <Typography component="p" className="old-page-intro">Top Heights Solar designs, installs and maintains clean energy systems for homes, businesses, schools and farms across Kenya.</Typography>
      <ul className="old-service-list">{services.map(service => <li key={service.id}>
        <Typography component="h2" variant="h2"><RouterLink to={`/services/${service.id}`}>{service.title}</RouterLink></Typography>
        <Typography component="p">{service.shortDescription}</Typography>
        <div className="old-related-links"><RouterLink to={`/services/${service.id}`}>Service details</RouterLink><Button size="small" onClick={() => { setSelectedService(service); setDialogOpen(true); }}>Ask about this service</Button></div>
      </li>)}</ul>
      <Box className="old-service-contact"><Typography component="h2" variant="h2">Need a custom solar solution?</Typography><Typography component="p">Tell us your location, power needs and budget. We will recommend a practical solar system.</Typography><Button variant="contained" startIcon={<WhatsApp />} onClick={handleWhatsAppContact}>Get a quote</Button></Box>
      <Typography component="h2" variant="h2" className="old-related-heading">Related links</Typography>
      <div className="old-related-links"><Link to="/shop">Solar panels, batteries and inverters</Link><Link to="/blog">Read our solar guides</Link></div>
    </Container>
    {dialogOpen && selectedService && <ServiceDialog open={dialogOpen} onClose={() => { setDialogOpen(false); window.setTimeout(() => setSelectedService(null), 300); }} service={selectedService} />}
    <Footer />
  </Box>;
};

export default Services;
