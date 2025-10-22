import { useNavigate } from "react-router-dom";
import { addUser, updateRelationship, getUsers } from "../../services/genealogy";
import { use, useEffect, useState } from "react";

function NewGenelogy() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [isLoading, setLoading] = useState(true);
  const [userSelect, setUserSelect] = useState({})
  const [userSelected, setUserSelected] = useState({})

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const users = await getUsers();
        console.log(users)
        const userNew = users.filter(user => (user?.parentIds.length === 0))
        setUserSelect(userNew)
      } catch (error) {

      } finally {
        setLoading(false)
      }
    };
    fetchApi();
  }, []);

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
  const handleChange_userSelected = (e) => {
    const tmp = userSelect.find(item => (item.id === e.target.value))
    setUserSelected(tmp)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = { spouseId: null, childrenIds: [userSelected.id], death: null, parentIds: [], ...formData }
    try {
      const res = await addUser(data)
      await updateRelationship(userSelected.id, {parentIds: [res.id]})
    } catch (error) {
      alert("Vui lòng thử lại sau!")
    }
    console.log(data)
  };


  if (isLoading) return <div className="text-center text-lg font-semibold text-gray-600 py-10">Loading...</div>

  return (
    <>
      <div className="font-bold border-1 p-2 mb-3 rounded-md bg-white border-solid border-black">
        <div>
          <select name="userSelected" id="" onChange={handleChange_userSelected}>
            {userSelect.map(user => (
              <option value={user.id} >{user.name}</option>
            ))}
          </select>
        </div>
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

export default NewGenelogy;
