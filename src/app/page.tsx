import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-100 flex flex-col items-center justify-center px-4">
      <main className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg">
              <svg
                className="w-12 h-12 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">
            Status Saver for WhatsApp
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            View, play, and save WhatsApp statuses directly to your gallery.
            Simple, fast, and privacy-focused.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-green-100">
            <div className="text-2xl mb-2">👁️</div>
            <h3 className="font-semibold text-gray-800">View Statuses</h3>
            <p className="text-sm text-gray-500 mt-1">
              Browse all WhatsApp statuses in one place
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-green-100">
            <div className="text-2xl mb-2">▶️</div>
            <h3 className="font-semibold text-gray-800">Play Videos</h3>
            <p className="text-sm text-gray-500 mt-1">
              Watch video statuses with a built-in player
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-green-100">
            <div className="text-2xl mb-2">💾</div>
            <h3 className="font-semibold text-gray-800">Save to Gallery</h3>
            <p className="text-sm text-gray-500 mt-1">
              Download photos and videos to your gallery
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-md"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3.18 23.76a2 2 0 001.07-.31l12.44-7.17-2.79-2.79-10.72 10.27zM.36 1.13A2 2 0 000 2.24v19.52a2 2 0 00.36 1.11l.06.06 10.94-10.94v-.26L.42 1.07l-.06.06zM20.64 10.6l-2.77-1.6-3.13 3.13 3.13 3.13 2.8-1.62a2 2 0 000-3.04zM4.25.55L16.69 7.72l-2.79 2.79L3.18.24A2 2 0 014.25.55z" />
            </svg>
            Get it on Google Play
          </a>
          <Link
            href="/privacy-policy"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-full transition-colors shadow-sm border border-gray-200"
          >
            Privacy Policy
          </Link>
        </div>
      </main>

      <footer className="mt-16 text-center text-sm text-gray-400 pb-8">
        <p>
          &copy; {new Date().getFullYear()} Status Saver for WhatsApp. All
          rights reserved.
        </p>
        <p className="mt-1">
          <Link href="/privacy-policy" className="hover:text-green-600 underline">
            Privacy Policy
          </Link>
        </p>
      </footer>
    </div>
  );
}
