import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { visuallyHidden } from '../lib/visually-hidden'
import { WishlistView } from '../components/wishlist-view'
import { getBasePath } from '../lib/get-base-path'
import { loadWishlistWithArt } from '../services/load-wishlist-with-art'

// A server component: the wishlist is read and validated while the site is
// built, so the published page is plain static HTML.
export default async function HomePage() {
  const { consoles, games } = await loadWishlistWithArt(
    process.env,
    process.cwd(),
    getBasePath()
  )

  return (
    <Container maxWidth="lg" component="main" sx={{ py: 3 }}>
      {/* The sidebar and games speak for themselves, so the heading is only
          for screen readers and for the deploy smoke test. */}
      <Typography component="h1" sx={visuallyHidden}>
        Video Games Wishlist
      </Typography>
      <WishlistView consoles={consoles} games={games} />
      <Typography
        component="footer"
        variant="caption"
        color="text.secondary"
        align="center"
        sx={{ display: 'block', mt: 4 }}
      >
        Cover art and game details from{' '}
        <Link href="https://www.igdb.com" rel="noopener noreferrer">
          IGDB.com
        </Link>
      </Typography>
    </Container>
  )
}
