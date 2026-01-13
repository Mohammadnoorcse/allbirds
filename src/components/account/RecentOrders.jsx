const RecentOrders = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="font-serif text-xl font-bold mb-4">Recent Orders</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-gray-500 border-b">
            <tr>
              <th className="py-2 text-left">Order ID</th>
              <th className="py-2 text-left">Date</th>
              <th className="py-2 text-left">Status</th>
              <th className="py-2 text-left">Total</th>
            </tr>
          </thead>
          <tbody>
            {[
              { id: "#1023", date: "12 Jan 2026", status: "Delivered", total: "$200" },
              { id: "#1022", date: "08 Jan 2026", status: "Processing", total: "$420" },
            ].map((order, i) => (
              <tr key={i} className="border-b last:border-none">
                <td className="py-3 font-medium">{order.id}</td>
                <td className="py-3">{order.date}</td>
                <td className={`py-3 font-medium ${
                  order.status === "Delivered" ? "text-green-600" : "text-orange-500"
                }`}>
                  {order.status}
                </td>
                <td className="py-3 font-bold">{order.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;
