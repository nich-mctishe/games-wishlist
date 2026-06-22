import { parse } from 'yaml'
import { promises as fs } from 'fs'
import path from 'path'

const pathToWishlist = path.resolve(process.cwd(), './config/wishlist.yaml')
const pathToWishlistConfig = path.resolve(process.cwd(), './src/config/wishlist.json')

function parseWishlist(wishlist) {
  return parse(wishlist)
}

async function fetchWishlist() {
  const wishlist = await fs.readFile(pathToWishlist, 'utf8')

  return wishlist
}

async function writeWishlist(wishlist) {
  await fs.writeFile(pathToWishlistConfig, wishlist)
}

export async function main() {
  console.log('Fetching wishlist from config/wishlist.yaml')
  const wishlist = await fetchWishlist()
  const parsedWishlist = parseWishlist(wishlist)
  const strinifiedWishlist = JSON.stringify(parsedWishlist, null, 2)

  await writeWishlist(strinifiedWishlist)

  console.log('Wishlist has been parsed and saved to config/wishlist.json')
}

main()
