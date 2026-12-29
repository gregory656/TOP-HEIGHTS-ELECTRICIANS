import React, { useEffect, useMemo, useState } from 'react';
import {
  AppBar, Backdrop, Badge, Box, Button, Collapse, Drawer, IconButton,
  InputAdornment, List, ListItemButton, ListItemText, Menu, MenuItem,
  TextField, Toolbar, Typography,
} from '@mui/material';
import {
  ArticleOutlined, Close, ElectricalServicesOutlined, ExpandLess, ExpandMore,
  HomeOutlined, InfoOutlined, Menu as MenuIcon, Search as SearchIcon,
  ShoppingBagOutlined, AdminPanelSettingsOutlined, SchoolOutlined,
  Star,
} from '@mui/icons-material';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useProducts } from '../hooks/useProducts';
import { services } from '../data/services';
import { starterGuides } from '../data/starterGuides';
import { subscribePosts, type BlogPost } from '../services/contentService';
import LoginModal from './LoginModal';
import CheckoutSidebar from './CheckoutSidebar';
import PremiumSidebar, { type NavItem } from './PremiumSidebar';
import { useCart } from '../context/CartContext';
import { clearAdminAccessFlag, clearStoredUsername } from '../utils/courseStorage';
import { QuoteWizard } from './SolarExperiences';
import BrandLogo from './BrandLogo';
import SiteLoader from './SiteLoader';
import PrivacyConsent from './PrivacyConsent';
import ReviewPrompt from './ReviewPrompt';

const adminNavItems: NavItem[] = [
  { text: 'Home', icon: <HomeOutlined />, path: '/' },
  { text: 'Services', icon: <ElectricalServicesOutlined />, path: '/services' },
  { text: 'Shop', icon: <ShoppingBagOutlined />, path: '/shop' },
  { text: 'Blog', icon: <ArticleOutlined />, path: '/blog' },
  { text: 'About', icon: <InfoOutlined />, path: '/about' },
  { text: 'Business admin', icon: <AdminPanelSettingsOutlined />, path: '/admin', adminOnly: true },
  { text: 'Learning admin', icon: <SchoolOutlined />, path: '/admin-dashboard', adminOnly: true },
];

type SearchResult = { title: string; type: string; path: string };

function SidebarNav({
  activePath,
  categories,
  expanded,
  onToggle,
  onNavigate,
}: {
  activePath: string;
  categories: string[];
  expanded: { services: boolean; shop: boolean };
  onToggle: (key: 'services' | 'shop') => void;
  onNavigate?: () => void;
}) {
  const currentService = activePath.startsWith('/services/');
  const currentShop = activePath.startsWith('/shop');
  return <Box component="nav" aria-label="Main navigation" className="help-sidebar-nav">
    <List disablePadding>
      <ListItemButton component={Link} to="/" selected={activePath === '/'} onClick={onNavigate}>
        <ListItemText primary="Home" />
      </ListItemButton>
      <ListItemButton selected={currentService || activePath === '/services'} aria-expanded={expanded.services} onClick={() => onToggle('services')}>
        <ListItemText primary="Services" />{expanded.services ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={expanded.services} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {services.map(service => <ListItemButton key={service.id} component={Link} to={`/services/${service.id}`} selected={activePath === `/services/${service.id}`} onClick={onNavigate} className="help-sidebar-nested"><ListItemText primary={service.title} /></ListItemButton>)}
        </List>
      </Collapse>
      <ListItemButton selected={currentShop} aria-expanded={expanded.shop} onClick={() => onToggle('shop')}>
        <ListItemText primary="Shop" />{expanded.shop ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={expanded.shop} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          <ListItemButton component={Link} to="/shop" selected={window.location.pathname === '/shop' && !window.location.search} onClick={onNavigate} className="help-sidebar-nested"><ListItemText primary="All products" /></ListItemButton>
          {categories.map(category => <ListItemButton key={category} component={Link} to={`/shop?category=${encodeURIComponent(category)}`} selected={window.location.pathname === '/shop' && new URLSearchParams(window.location.search).get('category') === category} onClick={onNavigate} className="help-sidebar-nested"><ListItemText primary={category} /></ListItemButton>)}
        </List>
      </Collapse>
      <ListItemButton component={Link} to="/blog" selected={activePath === '/blog'} onClick={onNavigate}><ListItemText primary="Blog" /></ListItemButton>
      <ListItemButton component={Link} to="/about" selected={activePath === '/about'} onClick={onNavigate}><ListItemText primary="About" /></ListItemButton>
      <ListItemButton component={Link} to="/review" selected={activePath === '/review'} onClick={onNavigate}>
        <ListItemText primary="Rate us" />
        <Box className="review-sidebar-stars" aria-hidden="true"><Star /><Star /><Star /></Box>
      </ListItemButton>
      <ListItemButton component={Link} to="/privacy" selected={activePath === '/privacy'} onClick={onNavigate}><ListItemText primary="Privacy" /></ListItemButton>
    </List>
  </Box>;
}

const Layout: React.FC = () => {
  const location = useLocation();
  const { user, logout, isAuthenticated, loginModalOpen, setLoginModalOpen, authLoading } = useAuth();
  const { cartCount } = useCart();
  const { products } = useProducts();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountAnchor, setAccountAnchor] = useState<HTMLElement | null>(null);
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [posts, setPosts] = useState<BlogPost[]>(starterGuides);
  const [expanded, setExpanded] = useState({ services: true, shop: true });
  const currentRoute = `${location.pathname}${location.search}`;
  const [previousRoute, setPreviousRoute] = useState(currentRoute);
  const isAdminArea = ['/admin', '/admin-dashboard', '/student-dashboard', '/profile'].some(path => location.pathname.startsWith(path));
  const adminAccess = !authLoading && user?.role === 'admin';
  const activePath = location.pathname.startsWith('/shop/') ? '/shop' : location.pathname.startsWith('/blog/') ? '/blog' : location.pathname;

  useEffect(() => subscribePosts(items => setPosts(items), () => undefined), []);
  if (previousRoute !== currentRoute) {
    setPreviousRoute(currentRoute);
    setMobileOpen(false);
    setSearchOpen(false);
  }

  const categories = useMemo(() => [...new Set(products.map(product => product.category).filter(Boolean))].sort(), [products]);
  const searchResults = useMemo<SearchResult[]>(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return [];
    const results: SearchResult[] = [
      ...services.filter(service => `${service.title} ${service.shortDescription}`.toLocaleLowerCase().includes(normalized)).map(service => ({ title: service.title, type: 'Service', path: `/services/${service.id}` })),
      ...products.filter(product => `${product.name} ${product.category} ${product.description || ''}`.toLocaleLowerCase().includes(normalized)).map(product => ({ title: product.name, type: 'Product', path: `/shop/${product.slug || product.id}` })),
      ...posts.filter(post => `${post.title} ${post.excerpt} ${post.category}`.toLocaleLowerCase().includes(normalized)).map(post => ({ title: post.title, type: 'Blog', path: `/blog/${post.slug}` })),
    ];
    return results.slice(0, 10);
  }, [posts, products, query]);

  const handleLogout = () => { clearStoredUsername(); clearAdminAccessFlag(); logout(); setAccountAnchor(null); };
  const openQuote = () => window.dispatchEvent(new Event('open-quote-wizard'));
  const toggleGroup = (key: 'services' | 'shop') => setExpanded(current => ({ ...current, [key]: !current[key] }));
  const sidebarProps = { activePath, categories, expanded, onToggle: toggleGroup, onNavigate: () => setMobileOpen(false) };

  return <Box className="site-app" sx={{ minHeight: '100vh' }}>
    <Backdrop sx={{ zIndex: theme => theme.zIndex.drawer + 5, color: '#1a73e8', bgcolor: 'rgba(255,255,255,.92)' }} open={authLoading}><SiteLoader label="Loading your account…" /></Backdrop>
    <AppBar position="sticky" elevation={0} className="help-app-header">
      <Toolbar className="help-app-toolbar">
        <IconButton className="help-menu-button" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><MenuIcon /></IconButton>
        <Link to="/" className="help-brand" aria-label="Top Heights home"><BrandLogo size={38} /><span>Top Heights Electricals</span></Link>
        <Box className="help-search-wrap">
          <TextField value={query} onChange={event => { setQuery(event.target.value); setSearchOpen(true); }} onFocus={() => setSearchOpen(true)} onKeyDown={event => { if (event.key === 'Escape') { setSearchOpen(false); setQuery(''); } }} placeholder="Search services, products and articles" size="small" type="search" fullWidth inputProps={{ 'aria-label': 'Search services, products and blog titles', role: 'combobox', 'aria-expanded': searchOpen, 'aria-controls': 'site-search-results' }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> }} />
          {searchOpen && query.trim() && <Box id="site-search-results" className="help-search-results" role="listbox">{searchResults.length ? searchResults.map(result => <Link key={`${result.type}-${result.path}`} to={result.path} onClick={() => { setQuery(''); setSearchOpen(false); }} role="option"><span>{result.title}</span><small>{result.type}</small></Link>) : <Typography role="status">No results found</Typography>}</Box>}
        </Box>
        <IconButton className="help-cart-button" aria-label={`Open cart, ${cartCount} items`} onClick={() => setCheckoutOpen(true)}><Badge badgeContent={cartCount} color="primary"><ShoppingBagOutlined /></Badge></IconButton>
        {isAuthenticated && user ? <>
          <Button className="help-account-button" onClick={event => setAccountAnchor(event.currentTarget)} aria-haspopup="menu" aria-expanded={Boolean(accountAnchor)}>{user.name}</Button>
          <Menu anchorEl={accountAnchor} open={Boolean(accountAnchor)} onClose={() => setAccountAnchor(null)}>
            <MenuItem component={Link} to="/profile" onClick={() => setAccountAnchor(null)}>My profile</MenuItem>
            {adminAccess ? <MenuItem component={Link} to="/admin" onClick={() => setAccountAnchor(null)}>Business admin</MenuItem> : <MenuItem component={Link} to="/student-dashboard" onClick={() => setAccountAnchor(null)}>My learning</MenuItem>}
            {adminAccess && <MenuItem component={Link} to="/admin-dashboard" onClick={() => setAccountAnchor(null)}>Learning admin</MenuItem>}
            <MenuItem onClick={handleLogout}>Sign out</MenuItem>
          </Menu>
        </> : <Button className="help-sign-in" onClick={() => setLoginModalOpen(true)}>Sign in</Button>}
        <Button className="help-quote-button" variant="contained" onClick={openQuote}>Get a quote</Button>
      </Toolbar>
    </AppBar>

    <Box className={`help-app-shell ${isAdminArea ? 'help-admin-shell' : ''}`}>
      {isAdminArea ? <PremiumSidebar navItems={adminNavItems.filter(item => !item.adminOnly || adminAccess)} collapsed={false} activePath={activePath} isAdmin={adminAccess} logoSrc="/topeheights.jpeg" logoAlt="Top Heights" onToggle={() => undefined} /> : <Box component="aside" className="help-desktop-sidebar"><SidebarNav {...sidebarProps} /></Box>}
      <Drawer anchor="left" open={mobileOpen} onClose={() => setMobileOpen(false)} PaperProps={{ className: 'help-mobile-drawer' }}>
        <Box className="help-drawer-heading"><Link to="/" className="help-brand" onClick={() => setMobileOpen(false)}><BrandLogo size={36} /><span>Top Heights Electricals</span></Link><IconButton aria-label="Close navigation" onClick={() => setMobileOpen(false)}><Close /></IconButton></Box>
        <SidebarNav {...sidebarProps} />
      </Drawer>
      <Box component="main" className={`help-page-main ${isAdminArea ? 'help-admin-main' : ''}`}><Outlet /></Box>
    </Box>

    <LoginModal open={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
    <CheckoutSidebar open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    <QuoteWizard />
    <PrivacyConsent />
    <ReviewPrompt suppressed={loginModalOpen || checkoutOpen} />
  </Box>;
};

export default Layout;
