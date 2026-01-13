import { FaBox, FaHeart, FaMoneyBillWave } from "react-icons/fa";

const DashboardCards = () => {
  const stats = [
    { title: "Total Orders", value: "12", icon: <FaBox /> },
    { title: "Wishlist Items", value: "5", icon: <FaHeart /> },
    { title: "Total Spent", value: "$1,240", icon: <FaMoneyBillWave /> },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {stats.map((item, i) => (
        <div key={i} className="bg-white rounded-xl shadow-md p-6 flex items-center gap-4">
          <div className="w-12 h-12 flex items-center justify-center bg-black text-white rounded-full text-lg">
            {item.icon}
          </div>
          <div>
            <p className="text-gray-500 text-sm">{item.title}</p>
            <h3 className="text-xl font-bold">{item.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;
