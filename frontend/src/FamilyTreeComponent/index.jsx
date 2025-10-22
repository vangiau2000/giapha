import React from 'react';
import FamilyTree from 'react-family-tree';
// import './FamilyTree.css'; 

// 🚨 Bổ sung dữ liệu cho tất cả các con để cây được vẽ đầy đủ
const initialData = [
  {
    "id": "dc78",
    "spouseId": "9e99",
    "childrenIds": ["2459", "ded5", "4b51", "4364"],
    "death": null,
    "name": "Nguyễn Văn Vũ (Cha)",
    "sex": "male",
    "birth": "2020-01-01"
  },
  {
    "id": "9e99",
    "spouseId": "dc78",
    "childrenIds": ["2459", "ded5", "4b51", "4364"],
    "death": null,
    "name": "Lê Thị Lưu (Mẹ)",
    "sex": "female",
    "birth": "2020-01-01"
  },
  // Các con
  {
    "id": "2459",
    "spouseId": null,
    "childrenIds": [],
    "death": null,
    "name": "Nguyễn Văn A (Con 1)",
    "sex": "male",
    "birth": "2045-01-01"
  },
  {
    "id": "ded5",
    "spouseId": null,
    "childrenIds": [],
    "death": null,
    "name": "Nguyễn Thị B (Con 2)",
    "sex": "female",
    "birth": "2046-01-01"
  },
  {
    "id": "4b51",
    "spouseId": null,
    "childrenIds": [],
    "death": null,
    "name": "Nguyễn Văn C (Con 3)",
    "sex": "male",
    "birth": "2047-01-01"
  },
  {
    "id": "4364",
    "spouseId": null,
    "childrenIds": [],
    "death": null,
    "name": "Nguyễn Thị D (Con 4)",
    "sex": "female",
    "birth": "2048-01-01"
  }
];

// Kích thước của mỗi "node" (người)
const BOX_WIDTH = 180;
const BOX_HEIGHT = 80;

// Hàm tìm kiếm người theo ID
const getPersonById = (id) => initialData.find(p => p.id === id);

// Component hiển thị thông tin từng người (Node Component)
const NodeBox = ({ node }) => {
  const person = getPersonById(node.id);

  if (!person) return null;

  const style = {
    width: BOX_WIDTH,
    height: BOX_HEIGHT,
    left: node.left,
    top: node.top,
    position: 'absolute',
    border: '1px solid #aaa',
    borderRadius: '10px',
    padding: '10px',
    backgroundColor: person.sex === 'male' ? '#eaf5ff' : '#fff0f5', // Xanh nhạt cho Nam, Hồng nhạt cho Nữ
    cursor: 'pointer',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    textAlign: 'left',
    transition: 'transform 0.2s',
    zIndex: 1
  };

  return (
    <div 
      style={style} 
      title={`Ngày sinh: ${person.birth}`}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ fontWeight: 'bold', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', color: '#333' }}>
        {person.name}
      </div>
      <div style={{ fontSize: '13px', color: '#555' }}>
        {person.sex === 'male' ? '👨 Nam' : '👩 Nữ'}
      </div>
      <div style={{ fontSize: '12px', color: 'gray' }}>
        Sinh: {new Date(person.birth).getFullYear()}
      </div>
    </div>
  );
};

// Component chính
const FamilyTreeComponent = () => {
  
  // Hàm ánh xạ dữ liệu gốc sang định dạng của FamilyTree
  const mapDataToFamilyTree = (data) => {
    return data.map(person => ({
      id: person.id,
      parents: [], 
      spouses: person.spouseId ? [{ id: person.spouseId, type: 'marriage' }] : [],
      
      // 💡 SỬA LỖI: Đảm bảo person.childrenIds luôn là một mảng trước khi gọi map()
      children: (person.childrenIds || []).map(childId => ({ id: childId, type: 'blood' })),
    }));
  };

  const familyData = mapDataToFamilyTree(initialData);

  // ID của người dùng làm gốc để vẽ cây (Nguyễn Văn Vũ)
  const rootId = 'dc78';

  return (
    <div className="family-tree-container">
      <h2>Bản Đồ Gia Phả (Family Tree)</h2>
      <div className="family-tree-wrapper">
        <FamilyTree
          rootId={rootId}
          nodes={familyData}
          width={BOX_WIDTH}
          height={BOX_HEIGHT}
          nodeComponent={NodeBox}
          // Khoảng cách giữa các node
          gap={{
            x: 40, // Khoảng cách ngang giữa các con
            y: 70, // Khoảng cách dọc giữa các thế hệ
          }}
          // Định nghĩa màu sắc và độ dày của các đường kết nối
          lineColor="#6c757d" // Màu xám đậm hơn
          lineWidth={2}
          // Vẽ cây theo chiều dọc (Vertical)
          isVertical={true} 
        />
      </div>
      <p style={{ marginTop: '20px', fontSize: '12px', color: '#777' }}>
        * Cây được vẽ với ông Nguyễn Văn Vũ (ID: dc78) làm gốc. Vợ/chồng được đặt cạnh nhau. Con cái nằm ở tầng dưới.
      </p>
    </div>
  );
};

export default FamilyTreeComponent;