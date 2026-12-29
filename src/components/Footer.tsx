import React, { useState } from 'react';
import { Box, Button, Container, Stack, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const socialLinks = [
  { label: 'WhatsApp', url: 'https://wa.me/254711343412' },
  { label: 'Instagram', url: 'https://www.instagram.com/topheightselectricians?igsh=ZjBvcTU3ZmV3bWFy' },
  { label: 'Facebook', url: 'https://facebook.com/TopHeightsElectricalsPLC' },
  { label: 'YouTube', url: 'https://youtube.com/@topheightselectricians' },
];

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    window.setTimeout(() => setSubscribed(false), 2600);
  };

  return <Box component="footer" className="site-footer">
    <Container maxWidth="lg">
      <div className="site-footer-columns">
        <section>
          <Typography component="h2">Top Heights Solar</Typography>
          <Typography>Clean energy systems for Kenya</Typography>
          <Typography className="site-footer-description">Solar design, installation, battery backup, and maintenance for homes, businesses, schools, and farms.</Typography>
          <Typography>Nairobi, Kenya</Typography>
          <a href="tel:+254711343412">+254 711 343 412</a>
          <a href="mailto:topheightselectricals@gmail.com">topheightselectricals@gmail.com</a>
        </section>
        <section>
          <Typography component="h2">Explore</Typography>
          <nav aria-label="Footer navigation">
            <Link to="/services">Solar Services</Link>
            <Link to="/shop">Solar Shop</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/about">About Top Heights</Link>
            <Link to="/review">Rate us</Link>
          </nav>
          <nav aria-label="Social media">
            {socialLinks.map(item => <a key={item.label} href={item.url} target="_blank" rel="noopener noreferrer">{item.label}</a>)}
          </nav>
        </section>
        <section>
          <Typography component="h2">Get solar updates</Typography>
          <Typography>Receive practical solar offers, maintenance tips, and installation availability.</Typography>
          <Box component="form" onSubmit={handleSubscribe} className="site-footer-form">
            <label htmlFor="footer-email">Email address</label>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <TextField id="footer-email" type="email" size="small" value={email} onChange={event => setEmail(event.target.value)} inputProps={{ 'aria-label': 'Email address' }} />
              <Button type="submit" variant="outlined">{subscribed ? 'Done' : 'Subscribe'}</Button>
            </Stack>
          </Box>
        </section>
      </div>
      <div className="site-footer-bottom">
        <Typography>© 2026 Top Heights Solar. All rights reserved.</Typography>
        <nav aria-label="Privacy links"><Link to="/privacy">Privacy policy</Link><button type="button" onClick={() => window.dispatchEvent(new Event('open-privacy-preferences'))}>Privacy choices</button></nav>
      </div>
      <Typography className="site-footer-credit">Designed and developed by Gregory and Mwangi Ngugi</Typography>
    </Container>
  </Box>;
};

export default Footer;
