import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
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
    <Container maxWidth="lg" component="main" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" align="center" gutterBottom>
        Video Games Wishlist
      </Typography>
      <WishlistView consoles={consoles} games={games} />
    </Container>
  )
}
