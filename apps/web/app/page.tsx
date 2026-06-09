export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-indigo-400 mb-3">HireIQ</h1>
          <p className="text-gray-400 text-lg">AI-powered interview analyzer</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-8 shadow-xl border border-gray-800">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Interview Transcript
          </label>
          <textarea
            className="w-full bg-gray-800 text-white rounded-xl p-4 h-56 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm leading-relaxed placeholder-gray-600"
            placeholder="Paste your interview transcript here..."
          />
          <button className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-3 rounded-xl transition-colors">
            Analyze Interview
          </button>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          Powered by Claude AI
        </p>
      </div>
    </div>
  );
}
