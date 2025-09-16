export default function Contact() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p className="mb-6">Call us at <a href="tel:9544016609" className="text-brand underline">954-401-6609</a></p>
      <form className="space-y-4 max-w-md mx-auto">
        <input className="w-full border p-2" type="text" placeholder="Name" />
        <input className="w-full border p-2" type="email" placeholder="Email" />
        <input className="w-full border p-2" type="tel" placeholder="Phone" />
        <textarea className="w-full border p-2" placeholder="Message"></textarea>
        <button className="bg-brand text-white px-6 py-2 rounded-lg">Send</button>
      </form>
    </div>
  )
}