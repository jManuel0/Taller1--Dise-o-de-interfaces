export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="max-w-sm bg-white rounded-lg shadow-lg overflow-hidden border-4 border-red-400">
        <img 
          src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
          alt="Mountain landscape"
          className="w-full h-48 object-cover"
        />
        
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Red Heaven
          </h2>
          
          <p className="text-gray-600 mb-4">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
          </p>
          
          <div className="flex gap-2">
            <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm">
              #tailwind
            </span>
            <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm">
              #frontendeverything
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}