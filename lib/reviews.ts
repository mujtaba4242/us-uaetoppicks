import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const reviewsDir = path.join(process.cwd(), 'content', 'reviews')

export interface Review {
  title: string
  slug: string
  category: string
  rating: number
  price: string
  brand: string
  image: string
  excerpt: string
  date: string
  content?: string
}

export async function getAllReviews(): Promise<Review[]> {
  const files = fs.readdirSync(reviewsDir)
  const reviews = files
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const slug = file.replace('.md', '')
      const filePath = path.join(reviewsDir, file)
      const fileContents = fs.readFileSync(filePath, 'utf8')
      const { data } = matter(fileContents)
      return {
        ...data,
        slug,
      } as Review
    })

  return reviews.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export async function getReviewBySlug(slug: string): Promise<Review | null> {
  try {
    const filePath = path.join(reviewsDir, `${slug}.md`)
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)
    const processedContent = await remark()
      .use(html)
      .process(content)

    return {
      ...data,
      content: processedContent.toString(),
      slug,
    } as Review
  } catch (error) {
    return null
  }
}
