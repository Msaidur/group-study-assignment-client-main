import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const UserList = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const query = useQuery({
    queryKey: ["allUsersList"],
    queryFn: async () => {
      try {
        const url = `/allUsersList`;
        const response = await axiosSecure.get(url);
        console.log("users: ", response.data);
        return response.data;
      } catch (error) {
        console.error(error);
        throw error;
      }
    },
  });

  if (query.isLoading) {
    return (
      <div className="text-5xl flex justify-center items-center h-[90vh]">
        <span className="loading loading-infinity w-[400px] h-[250px]"></span>
      </div>
    );
  }

  if (query.isError) {
    return <div className="text-5xl text-red-500 text-center mt-8">{query.error.message}</div>;
  }

  return (
    <div className="p-6 md:p-10 bg-base-100 min-h-screen">
      <h2 className="text-3xl font-semibold text-center mb-6 text-base-700">User List</h2>

      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="table w-full border-separate border-spacing-0">
          {/* head */}
          <thead>
            <tr className="bg-blue-500 text-white">
              <th className="text-lg font-medium p-4">Name</th>
              <th className="text-lg font-medium p-4 hidden md:table-cell">Email</th>
            </tr>
          </thead>

          <tbody>
            {query.data.map((item) => (
              <tr
                key={item._id}
                className="hover:bg-base-100 transition-colors border-b border-base-200"
              >
                <td className="p-4 flex items-center gap-4">
                  <div className="avatar">
                    <div className="mask mask-squircle w-12 h-12">
                      {item.image ? (
                        <img
                          src={item.image || "https://img.icons8.com/ink/48/businessman.png"}
                          alt="User"
                        />
                      ) : (
                        <img
                          src="https://img.icons8.com/ink/48/businessman.png"
                          alt="User"
                        />
                      )}
                    </div>
                  </div>
                  <span className="font-semibold text-base-700 text-xl">{item.username}</span>
                </td>

                <td className="text-xl p-4 text-base-600 hidden md:table-cell">{item.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
