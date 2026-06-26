import Title from "@/components/dashbordcontent/Title";
import UserCard from "@/components/dashbordcontent/UserCard";
import Getapi from "@/lib/Getapi";

const ManageUsers = async () => {
  const res = await Getapi(`/api/alluser`);
  const users = Array.isArray(res) ? res : (res?.data ?? []);

  return (
    <div className="px-3 sm:px-4 lg:px-6">
      <Title
        title="Manage Users"
        description={`Total Users: ${users.length}`}
      />
      <div className="mt-6">
        <UserCard users={users} />
      </div>
    </div>
  );
};

export default ManageUsers;
