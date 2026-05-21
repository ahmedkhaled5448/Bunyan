 import TableDashboard from "../../components/Ui/TableDashboard/TableDashboard";

  import { Outlet, useOutletContext } from "react-router-dom";
function Users() {
  return (
    <section className="py-4">
        <Outlet context={useOutletContext()} />
      </section>

  )
};

export default Users;