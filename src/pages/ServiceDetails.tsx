import { Box, Button, Container, Typography } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { services } from '../data/services';
import pages from '../../backend/functions/src/publicPages.json';
import PublicPageMeta from '../components/PublicPageMeta';
import PageMeta from '../components/PageMeta';
import Footer from '../components/Footer';
import { publicAsset } from '../utils/publicAsset';

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = services.find(item => item.id === slug);
  const path = '/services/' + slug;
  const page = pages.find(item => item.path === path);

  if (!service || !page) return <Container className="old-text-column" sx={{ py: 6 }}><PageMeta title="Service unavailable" description="Explore our available solar services." path={path} noindex /><Typography component="h1" variant="h1">Service unavailable</Typography><Button component={Link} to="/services">View solar services</Button></Container>;

  return <Box className="old-service-detail">
    <PublicPageMeta path={path} />
    <Container maxWidth="lg" className="old-detail-column">
      <Box component="nav" aria-label="Breadcrumb" className="old-breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><Link to="/services">Services</Link><span aria-hidden="true">›</span><span>{service.title}</span></Box>
      <div className="old-detail-layout">
        <Box component="article" className="old-detail-body">
          <Typography component="h1" variant="h1" id="service-overview">{page.heading}</Typography>
          <Typography component="p" className="old-page-intro">{page.text}</Typography>
          <Box component="img" className="old-service-image" src={publicAsset(service.image)} alt={`Stock photo illustrating ${service.title.toLowerCase()}`} width={service.id === 'solar-maintenance' ? 1800 : 1000} height={service.id === 'home-solar' || service.id === 'energy-audit' ? 667 : service.id === 'solar-maintenance' ? 1350 : 750} />
          <Typography component="h2" variant="h2" id="service-design">Designed around your energy needs</Typography>
          <Typography component="p">{service.fullDescription}</Typography>
          <ul>{service.keyBenefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
          <Typography component="h2" variant="h2" id="service-assessment">What to prepare for a solar assessment</Typography>
          <Typography component="p">Share your recent electricity usage, the appliances or equipment you operate, and when you use the most power. Tell us which loads need backup during an outage. Photographs of your roof or installation area can help start the discussion; the final design depends on the site assessment.</Typography>
          <Typography component="h2" variant="h2" id="service-price">How is the system size and price decided?</Typography>
          <Typography component="p">There is no single solar package that suits every property. The required capacity depends on energy use, roof conditions, storage requirements and equipment compatibility. Ask for a proposal that explains the selected equipment, installation scope and support arrangements before making a decision.</Typography>
          <Typography component="h2" variant="h2" id="service-related">Related links</Typography>
          <div className="old-related-links"><Link to="/services">All solar services</Link><Link to="/shop">Solar panels, batteries and inverters</Link><Link to="/blog">Read our solar guides</Link><a href={'https://wa.me/254711343412?text='+encodeURIComponent('Hello Top Heights, I would like to discuss '+service.title+'.')} target="_blank" rel="noreferrer">Discuss your installation</a></div>
        </Box>
        <Box component="aside" className="old-detail-aside"><Typography component="h2" variant="h3">On this page</Typography><nav aria-label="On this page"><a href="#service-overview">Overview</a><a href="#service-design">System design</a><a href="#service-assessment">Site assessment</a><a href="#service-price">Sizing and pricing</a><a href="#service-related">Related links</a></nav></Box>
      </div>
    </Container>
    <Footer />
  </Box>;
}
