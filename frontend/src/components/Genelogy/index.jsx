import { useEffect, useState } from "react";
import { getUsers } from "../../services/genealogy";
import { Outlet, Link } from "react-router-dom";

function Genelogy() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchApi = async () => {
      const res = await getUsers();
      setUsers(res);
    };
    fetchApi();
  }, []);

  return (
    <div className="grid grid-cols-[280px_1fr] gap-5">
      {/* Sidebar */}
      <div className="h-[calc(100vh-64px)] border-r border-gray-200 p-4 bg-white shadow-md overflow-y-auto">
        <h3 className="text-center font-bold py-4 text-xl border-b border-gray-300">
          Danh sách người
        </h3>
        <ul className="mt-4 space-y-3">
          {users.map((user) => (
            <li key={user.id}>
              <Link
                to={user.id.toString()}
                className="flex items-center p-3 rounded-lg hover:bg-blue-50 transition shadow-sm"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden shadow">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="ml-3">
                  <div className="font-semibold text-gray-900 text-md">{user.name}</div>
                  <div className="text-sm text-gray-500">{user.birth}</div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Nội dung chi tiết */}
      <div className="p-6 bg-gray-50 min-h-[calc(100vh-64px)] overflow-y-auto rounded-lg shadow-inner">
        <Outlet />
      </div>
    </div>
  );
}

export default Genelogy;
