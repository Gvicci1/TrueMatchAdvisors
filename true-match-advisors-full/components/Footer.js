export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-6 text-center text-sm">
      <p>© {new Date().getFullYear()} True Match Advisors. All rights reserved.</p>
      <p className="mt-2">
        We are not connected with or endorsed by the United States government or the federal Medicare program.
      </p>
    </footer>
  )
}