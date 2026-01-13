const ProfileCard = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center">
      <div>
        <h2 className="font-serif text-xl font-bold">Hello, John 👋</h2>
        <p className="text-gray-500 text-sm">john@email.com</p>
      </div>
      <button className="px-4 py-2 border rounded-md hover:bg-black hover:text-white transition">
        Edit Profile
      </button>
    </div>
  );
};

export default ProfileCard;
