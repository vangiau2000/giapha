import { useParams, useNavigate } from "react-router-dom";
import { getUserById, addUser, updateRelationship, deleteUser, getUsers } from "../../services/genealogy";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AddGenelogy() {
  const { id: userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [isLoading, setLoading] = useState(true);
  const [userEnd, setUserEnd] = useState({})

  useEffect(() => {
    const fetchApi = async () => {
      try {
        if (userId) {
          const response = await getUserById(userId);
          setUser(response[0]);
          setUserEnd(response[0]);
        }
      } catch (error) {
        console.log(error.response)
      } finally {
        setLoading(false)
      }
    };
    fetchApi();
  }, [userId]);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const users = await getUsers();
        const userMap = new Map();
        users.forEach(user => {
          userMap.set(user.id, user);
        });
        const userNew = { ...userEnd };
        if (userNew.spouseId != null) {
          userNew["spouseId"] = userMap.get(userNew["spouseId"])
        }
        if (userNew.childrenIds.length > 0) {
          const newChildren = [];
          userNew.childrenIds.map(item => {
            newChildren.push(userMap.get(item))
          })
          userNew.childrenIds = newChildren;
        }
        if (userNew.parentIds.length > 0) {
          const parents = [];
          userNew.parentIds.map(item => {
            parents.push(userMap.get(item))
          })
          userNew.parentIds = parents;
        }
        setUserEnd(userNew)
      } catch (error) {}
    };
    fetchApi();
  }, [user]);

  // cập nhật dữ liệu form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleChangeFile = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({
        ...formData,
        avatar: reader.result,
      });
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = { spouseId: null, childrenIds: [], death: null, parentIds: [] }
    for (let key in formData) {
      if (key !== "relationship") {
        data[key] = formData[key]
      }
    }
    try {
      if (formData["relationship"] === "children") {
        data.parentIds = [userId, user.spouseId]
      }
      const res = await addUser(data)
      if (formData["relationship"] === "spouse") {
        console.log("them vo chong")
        await updateRelationship(userId, { spouseId: res.id })
        await updateRelationship(res.id, { spouseId: userId })
      } else {
        console.log("them con")
        const childrenIds = [...user["childrenIds"], res.id];
        await updateRelationship(userId, { childrenIds: childrenIds })
        await updateRelationship(user.spouseId, { childrenIds: childrenIds })
        alert("Thành công")
      }
      navigate(`/users/${userId}`);
    } catch (error) {
      alert("Vui lòng thử lại sau!")
    }
  };

  const handleClick_delete_add = async (action) => {
    if (action === "delete") {
      const response = await deleteUser(userId);
      navigate("/users")
    }
  }

  if (isLoading) return <div className="text-center text-lg font-semibold text-gray-600 py-10">Loading...</div>

  return (
    <>
      <div className="p-6 bg-white rounded-lg shadow-lg mb-6">
        {/* Chủ hộ */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-4"></h2>
          <div className="flex items-center">
            <div className="w-20 h-20 rounded-full overflow-hidden shadow">
              <img
                src={userEnd?.avatar}
                alt={userEnd.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="ml-5">
              <div className="font-bold text-gray-900 text-lg">{userEnd.name}</div>
              <div className="text-sm text-gray-600">Ngày sinh: {userEnd.birth}</div>
              {userEnd.death && (
                <div className="text-sm text-red-500 font-medium">Ngày mất: {userEnd.death}</div>
              )}
              <div className="text-sm italic text-gray-500">
                Giới tính: {userEnd.sex === "male" ? "Nam" : "Nữ"}
              </div>
            </div>
          </div>
        </div>

        {/* Vợ/Chồng */}
        {userEnd.spouseId && (
          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">{userEnd.sex === "male"? "Vợ" : "Chồng"}</h3>
            <Link
              to={`/users/${userEnd.spouseId.id}`}
              className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition border border-gray-100"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden shadow">
                <img
                  src={userEnd.spouseId?.avatar}
                  alt={userEnd.spouseId.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="ml-4">
                <div className="font-medium text-gray-900">{userEnd.spouseId.name}</div>
                <div className="text-sm text-gray-500">{userEnd.spouseId.birth}</div>
              </div>
            </Link>
          </div>
        )}

        {/* Con cái */}
        {Array.isArray(userEnd.childrenIds) && userEnd.childrenIds.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-700 mb-3">Con cái</h3>
            <div className="space-y-2">
              {userEnd.childrenIds.map(
                (child) =>
                  child && (
                    <Link
                      key={child.id}
                      to={`/users/${child.id}`}
                      className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition border border-gray-100"
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden shadow">
                        <img
                          src={child?.avatar}
                          alt={child.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="ml-4">
                        <div className="font-medium text-gray-900">{child.name}</div>
                        <div className="text-sm text-gray-500">{child.birth}</div>
                      </div>
                    </Link>
                  )
              )}
            </div>
          </div>
        )}
         {/* Cha Mẹ */}
        {Array.isArray(userEnd.parentIds) && userEnd.parentIds.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-700 mb-3 mt-2">Cha Mẹ</h3>
            <div className="space-y-2">
              {userEnd.parentIds.map(
                (parent) =>
                  parent && (
                    <Link
                      key={parent.id}
                      to={`/users/${parent.id}`}
                      className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition border border-gray-100"
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden shadow">
                        <img
                          src={parent?.avatar}
                          alt={parent.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="ml-4">
                        <div className="font-medium text-gray-900">{parent.name}</div>
                        <div className="text-sm text-gray-500">{parent.birth}</div>
                      </div>
                    </Link>
                  )
              )}
            </div>
          </div>
        )}
      </div>

      {/* Nút xoá */}
      <div className="mb-6">
        <button
          onClick={() => handleClick_delete_add("delete")}
          className="px-4 py-2 bg-red-500 text-white rounded-md shadow hover:bg-red-600 transition"
        >
          Xoá
        </button>
      </div>

      {/* Form thêm */}
      <div className="p-6 bg-white rounded-lg shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium text-gray-700 mb-1">Tên</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
          </div>
          <div>
            <span className="block font-medium text-gray-700 mb-1">Giới tính</span>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2">
                <input type="radio" name="sex" id="sex-male" value={"male"} onChange={handleChange} />
                Nam
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="sex" id="sex-female" value={"female"} onChange={handleChange} />
                Nữ
              </label>
            </div>
          </div>
          <div>
            <label className="block font-medium text-gray-700 mb-1">Ngày sinh</label>
            <input
              type="date"
              name="birth"
              value={formData.birth}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="block font-medium text-gray-700 mb-1">Ngày mất</label>
            <input
              type="date"
              name="death"
              value={formData.death}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-red-300"
            />
          </div>
          <div>
            <label className="block font-medium text-gray-700 mb-1">Ảnh đại diện</label>
            <input
              type="file"
              name="avata"
              id=""
              onChange={handleChangeFile}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
                         file:rounded-md file:border-0
                         file:text-sm file:font-semibold
                         file:bg-blue-50 file:text-blue-700
                         hover:file:bg-blue-100"
            />
          </div>
          <div>
            <label className="block font-medium text-gray-700 mb-1">Quan hệ</label>
            <select
              name="relationship"
              id="relationship"
              defaultValue={""}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            >
              <option value="" disabled>-- Chọn quan hệ --</option>
              <option value="spouse">Vợ Chồng</option>
              <option value="children">Con Cái</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition"
          >
            Thêm
          </button>
        </form>
      </div>
    </>
  );
}

export default AddGenelogy;
