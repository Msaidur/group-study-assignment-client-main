import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import AssignmentCard from "../components/Assignment/AssignmentCard";
import useAxiosSecure from "../components/Hooks/useAxiosSecure";
import { Helmet } from "react-helmet";
import AssignmentDetails from "./AssignmentDetails";

const AllAssignment = () => {
  const axiosSecure = useAxiosSecure();
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const handleDeleteAssignment = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#0075ce",
      cancelButtonColor: "#bb1515",
      background: "#181616",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure
          .delete(`/assignmentDelete/${id}`)
          .then((res) => {
            // console.log("delete res: ", res);
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
              color: "#f8f5f5",
            });
            allAssignmentsMutation.refetch();
          })
          .catch((error) => console.log("error while deleting: ", error));
      }
    });
  };

  const showAllAssignments = async () => {
    try {
      const response = await axiosSecure.get("/allAssignment");
      console.log("all assignment response: ", response.data);
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const allAssignmentsMutation = useQuery({
    queryKey: ["allAssignment"],
    queryFn: showAllAssignments,
    onSuccess: () => console.log("allAssignments mutation function successfully executed"),
  });

  if (allAssignmentsMutation.isLoading) {
    return (
      <div className="text-5xl flex justify-center items-center h-[90vh]">
        <span className="loading loading-infinity w-[400px] h-[250px]"></span>
      </div>
    );
  }

  if (allAssignmentsMutation.isError) {
    return <div className="text-5xl">{allAssignmentsMutation.error.message}</div>;
  }

  return (
    <div className="flex justify-between items-center md:my-14">
      <Helmet>
        <meta charSet="utf-8" />
        <title>All Assignment</title>
      </Helmet>
      {allAssignmentsMutation.data?.length > 0 ? (
        <motion.div className="flex gap-4 flex-wrap justify-center items-center">
          {allAssignmentsMutation.data.map((item) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0 }}
              whileInView={{
                opacity: 1,
                x: 0,
                transition: { duration: 1 },
              }}
              viewport={{ once: true }}
            >
              <AssignmentCard
                item={item}
                setSelectedAssignment={setSelectedAssignment}
                handleDeleteAssignment={handleDeleteAssignment}
              />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="flex w-full justify-center items-center my-20">
          <p className="text-3xl md:text-5xl lg:text-7xl m-auto text-gray-300">
            There is no active Assignment
          </p>
        </div>
      )}
      
      <dialog id="my_modal_1" className="modal">
        <motion.div
          className="modal-box"
          drag
          dragConstraints={{ left: -10, right: 10, top: 10, bottom: 10 }}
        >
          {selectedAssignment && (
            <AssignmentDetails item={selectedAssignment} />
          )}
          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Close</button>
            </form>
          </div>
        </motion.div>
      </dialog>
    </div>
  );
};

export default AllAssignment;
