import { Button, Container, Stack, Typography } from '@mui/material';
import { OpenInNew } from '@mui/icons-material';
import PageMeta from '../components/PageMeta';
import Footer from '../components/Footer';
import { GOOGLE_REVIEW_URL } from '../constants/review';

export default function Review() {
  return <>
    <PageMeta title="Rate our work" description="Share your experience with Top Heights Electricals on Google." path="/review" />
    <Container className="review-page" maxWidth="md">
      <Stack spacing={2}>
        <Typography component="h1" variant="h1">Rate our work</Typography>
        <Typography>Please share your experience with Top Heights Electricals.</Typography>
        <Button
          component="a"
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          variant="contained"
          endIcon={<OpenInNew />}
          sx={{ alignSelf: 'flex-start', bgcolor: '#1a73e8', '&:hover': { bgcolor: '#1558b0' } }}
        >
          Write a Google review
        </Button>
      </Stack>
    </Container>
    <Footer />
  </>;
}

