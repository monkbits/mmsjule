export default function Footer() {
  return (
    <footer className="bg-gray-800 py-4">
      <div className="container mx-auto px-4 text-center">
        <p className="text-white">
          &copy; {new Date().getFullYear()} MyMonkMindset. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
