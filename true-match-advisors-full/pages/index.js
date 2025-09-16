import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <div className="relative bg-cover bg-center h-96" style={{backgroundImage: "url('https://images.unsplash.com/photo-1576765607924-3c4e6da53f6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')"}}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white">
          <h1 className="text-4xl font-bold mb-4">Your Trusted Medicare Partner</h1>
          <p className="mb-6">Guiding seniors with care, trust, and clarity.</p>
          <div className="space-x-4">
            <Link href="https://www.medicare.gov/plan-compare/#/?lang=en&year=2025" target="_blank" className="bg-accent text-black px-6 py-3 rounded-lg">Find Plans</Link>
            <a href="tel:9544016609" className="bg-white text-brand px-6 py-3 rounded-lg">Call Us</a>
          </div>
        </div>
      </div>
      <section className="container mx-auto py-12">
        <h2 className="text-2xl font-bold mb-4">Why Choose True Match Advisors</h2>
        <p>At True Match Advisors, we focus on trust, compliance, and helping you make confident Medicare choices.</p>
      </section>
      <section className="container mx-auto py-12">
        <h2 className="text-2xl font-bold mb-4">How We Help</h2>
        <ol className="list-decimal list-inside">
          <li>We listen to your needs.</li>
          <li>We compare top Medicare options.</li>
          <li>We guide you through enrollment.</li>
        </ol>
      </section>
      <section className="container mx-auto py-12">
        <h2 className="text-2xl font-bold mb-4">Latest Blog Posts</h2>
        <ul className="list-disc list-inside">
          <li><Link href="/blog/medicare-advantage-2025" className="text-brand underline">Understanding Medicare Advantage in 2025</Link></li>
          <li><Link href="/blog/choosing-right-plan" className="text-brand underline">How to Choose the Right Medicare Plan as a Senior</Link></li>
          <li><Link href="/blog/why-choose-true-match" className="text-brand underline">Why Choose True Match Advisors</Link></li>
        </ul>
      </section>
    </div>
  )
}