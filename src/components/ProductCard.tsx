import { Card, CardActionArea, CardContent, Typography, Box, Chip, Stack } from '@mui/material';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import type { Product } from '../data/products';
import ProductActions from './ProductActions';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
  onOrder?: (product: Product) => void;
  variant?: 'compact' | 'featured';
}

export default function ProductCard({ product, onOrder, variant = 'featured' }: ProductCardProps) {
  const compact = variant === 'compact';
  const padding = compact ? { xs: 1.25, sm: 1.5 } : { xs: 1.5, sm: 2.5 };
  return (
    <Card component="article" className={`catalogue-product-card catalogue-product-card--${variant}`} sx={{ height: '100%', display: 'flex', flexDirection: 'column', minWidth: 0,
      transition: 'border-color 160ms ease', '&:hover': { borderColor: 'primary.main' } }}>
      <CardActionArea component={RouterLink} to={`/shop/${product.slug || product.id}`} aria-label={`View ${product.name}`}
        sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start',
          '&.Mui-focusVisible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: -3 } }}>
        <Box sx={{ position: 'relative', bgcolor: '#F0F4F1' }}>
          <ProductImage product={product} square />
          <Chip label={product.inStock === false ? 'Unavailable' : product.inStock ? 'In stock' : 'Check availability'} size="small"
            sx={{ position: 'absolute', top: { xs: 6, sm: 10 }, left: { xs: 6, sm: 10 }, maxWidth: 'calc(100% - 12px)', height: 22, fontSize: { xs: '0.6rem', sm: '0.7rem' }, '& .MuiChip-label': { px: 0.75 }, bgcolor: 'background.paper', color: 'text.primary', fontWeight: 600 }} />
        </Box>
        <CardContent sx={{ p: padding, boxSizing: 'border-box', flex: 1, display: 'flex', flexDirection: 'column', width: '100%', '&:last-child': { pb: padding } }}>
          <Typography variant="overline" sx={{ color: 'primary.dark', display: { xs: 'none', sm: 'block' }, fontSize: '0.65rem', letterSpacing: '0.04em', lineHeight: 1.5, mb: 0.75 }}>
            {product.category}
          </Typography>
          <Typography component="h3" variant="h6" sx={{ fontWeight: 600, lineHeight: 1.4, mb: 1, fontSize: compact ? { xs: '0.82rem', sm: '0.95rem' } : { xs: '0.9rem', sm: '1.125rem' }, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '2.8em', overflowWrap: 'anywhere' }}>
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, display: compact ? 'none' : { xs: 'none', sm: '-webkit-box' }, WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.description}
          </Typography>
          <Stack spacing={1} sx={{ mt: 'auto' }}>
            <Typography component="p" sx={{ fontWeight: 800, fontSize: compact ? { xs: '0.95rem', sm: '1.1rem' } : { xs: '1rem', sm: '1.35rem' }, lineHeight: 1.35, overflowWrap: 'anywhere', fontVariantNumeric: 'tabular-nums' }}>
              KES {product.price.toLocaleString('en-KE')}
            </Typography>
            {product.comparisonPrice && product.comparisonPrice > product.price ? <Typography component="del" variant="body2" color="text.secondary">KES {product.comparisonPrice.toLocaleString('en-KE')}</Typography> : null}
            <Typography component="span" variant="body2" sx={{ color: 'primary.dark', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1, fontSize: { xs: '0.7rem', sm: '0.8rem' } }}>
              View product <ArrowForward sx={{ fontSize: 18 }} />
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
      <Box sx={{ p: padding, pt: 0 }}>
        <Box sx={{ pt: 1, borderTop: 1, borderColor: 'divider' }}>
          <ProductActions product={product} onOrder={onOrder} compact />
        </Box>
      </Box>
    </Card>
  );
}
