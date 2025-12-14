import React from "react";
import ActivityOverView from "../components/dashboard/ActivityOverView";
import DashAppointment from "../components/dashboard/DashAppointment";
import DashBoardEducation from "../components/dashboard/DashBoardEducation";
import DashBoardPatientfee from "../components/dashboard/DashBoardPatientfee";
import MedicineGraph from "../components/dashboard/MedicineGraph";


const DashboardPage = () => {
  return (
    <div className="container-fluid p-0">

      {/* TOP ROW: Activity (Left) & Appointment (Right) */}
      <div className="row g-3 mb-3">
        {/* On Mobile: Full Width (12). On Desktop: 4 columns */}
        <div className="col-12 col-lg-5 col-xl-4">
          <ActivityOverView />
        </div>

        {/* On Mobile: Full Width (12). On Desktop: 8 columns */}
        <div className="col-12 col-lg-7 col-xl-8">
          <DashAppointment />
        </div>
      </div>

      {/* BOTTOM ROW: Education, Graph, Fees */}
      <div className="row g-3">
        {/* On Mobile: Full (12). On Tablet: Half (6). On Desktop: 1/3 (4) */}
        <div className="col-12 col-md-6 col-lg-4">
          <DashBoardEducation />
        </div>

        {/* On Mobile: Full (12). On Tablet: Half (6). On Desktop: 1/3 (4) */}
        <div className="col-12 col-md-6 col-lg-4">
          <MedicineGraph />
        </div>

        {/* On Mobile: Full (12). On Tablet: Full (12). On Desktop: 1/3 (4) */}
        <div className="col-12 col-md-12 col-lg-4">
          <DashBoardPatientfee />
        </div>
      </div>

    </div>
  );
};

export default DashboardPage;
