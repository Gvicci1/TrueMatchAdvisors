import Link from 'next/link'

const posts = [
  { slug: "medicare-advantage-2025", title: "Understanding Medicare Advantage in 2025" },
  { slug: "choosing-right-plan", title: "How to Choose the Right Medicare Plan as a Senior" },
  { slug: "why-choose-true-match", title: "Why Choose True Match Advisors" },
]

export default function Blog() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      <ul>
        {posts.map(post => (
          <li key={post.slug} className="mb-4">
            <Link href={`/blog/${post.slug}`} className="text-brand underline">{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}