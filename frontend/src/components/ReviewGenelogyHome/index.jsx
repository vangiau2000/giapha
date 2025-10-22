import { useNavigate } from "react-router-dom";

function ReviewGenelogyHome() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center h-[calc(100vh-64px)] bg-gradient-to-br from-blue-50 to-indigo-50">
      <button
        onClick={() => navigate("/genelogy/sfsfs")}
        className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-lg shadow-lg hover:from-blue-600 hover:to-indigo-600 transition transform hover:-translate-y-1"
      >
        ➡️ Click vào đây để xem gia phả của bạn
      </button>
    </div>
  );
}

export default ReviewGenelogyHome;
