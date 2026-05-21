import { Routes , Route, Outlet } from "react-router-dom";  
import { useState } from "react"; 
import Footer from "../../components/Dashborad/Footer/Footer";
import Navbar from "../../components/Dashborad/Navbar/Navbar";
import Sidebar from "../../components/Dashborad/sidebar/Sidebar";
import Status from "./StatusPage";
import Projects from "./Projects";
import Users from "./Users";
import Developers from "./Developers"
import StatusPage from "./StatusPage";
import TableDashboard from "../../components/Ui/TableDashboard/TableDashboard";
import FormDashboard from "../../components/Ui/FormDashboard/FormDashboard"

function Dashboard() {
   const [activeTypingPage, setActiveTypingPage] = useState(null);

  return (
    <>
      <Navbar adminName="mohamed" />
      <div className="d-flex">
         <Sidebar activeTypingPage={activeTypingPage} />
        
        <main className="flex-grow-1">
           <Routes>
            <Route element={<Outlet context={{ setActiveTypingPage }} />}>
              
              <Route path="/" element={<StatusPage/>} />

              <Route path="/user" element={<Users />}>
                <Route index element={<TableDashboard title={"Users"} subject={"User"}/>}/>
                <Route path="add" element={<FormDashboard  pageName="user"/>} />
              </Route>

              <Route path="/projects" element={<Projects/>}>
                <Route index element={<TableDashboard title={"Projects"} subject={"Project"}/>}/>
                <Route path="add" element={<FormDashboard pageName="project" />}/>
              </Route>

              <Route path="/developers" element={<Developers/>}>
                <Route index element={<TableDashboard title={"Developers"} subject={"Developer"}/>}/>
                <Route path="add" element={<FormDashboard pageName="developer"/>}/>
              </Route>

            </Route>
          </Routes>
        </main>
      </div>
      <Footer />
    </>
  );
} 

export default Dashboard;