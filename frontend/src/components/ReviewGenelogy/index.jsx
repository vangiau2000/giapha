import { useEffect, useState, useRef } from "react";
import FamilyTree from "@balkangraph/familytree.js";
import { getUsers } from "../../services/genealogy";

function ReviewGenelogy() {
  const [users, setUsers] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const treeRef = useRef(null);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getUsers();
        setUsers(response);
      } catch (error) {
        console.log(error.response);
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, []);

  useEffect(() => {
    if (users.length === 0) return;

    const family = new FamilyTree(treeRef.current, {
      template: "tommy",
      nodes: users.map((u) => ({
        id: u.id,
        pids: u.spouseId ? [u.spouseId] : [], // vợ/chồng
        mid: u.parentIds?.[1] || null, // mẹ
        fid: u.parentIds?.[0] || null, // cha
        name: u.name,
        img: u.avatar,
        gender: u.sex === "male" ? "male" : "female",
        birth: u.birth,
      })),
      nodeBinding: {
        field_0: "name",
        field_1: "birth",
        img_0: "img",
      },
    });

    return () => {
      family.destroy(); // cleanup khi unmount
    };
  }, [users]);

  if (isLoading) return <div>Loading...</div>;

  return <div ref={treeRef} style={{ width: "100%", height: "600px" }} />;
}

export default ReviewGenelogy;
