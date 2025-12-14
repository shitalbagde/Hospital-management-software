import React from "react";
import { IoDocument, IoPeople } from "react-icons/io5";
import { RiMedicineBottleFill } from "react-icons/ri";
import { VscBook } from "react-icons/vsc";

const ActivityOverView = () => {
  return (
    <div
      // 1. Changed 'h-120' (invalid) to 'h-100' (standard) to match the neighbor.
      // 2. Added 'd-flex flex-column' so we can stretch the internal row.
      className="activityOverviewParentContainer shadow-lg rounded p-3 bg-white h-100 d-flex flex-column w-100"

    >
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="m-0">Activity Overview</h5>
        <div className="btn-group">
          <button
            type="button"
            className="btn btn-sm dropdown-toggle"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Select
          </button>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">All</a></li>
          </ul>
        </div>
      </div>

      {/* 3. Added 'flex-grow-1' to the row.
          This forces the colored buttons to expand and fill the remaining height
          if the neighbor (Appointment) is taller. */}
      <div className="row g-2 flex-grow-1">

        {/* FIRST: Appointment */}
        <div className="col-6">
          <div
            className="activityOverViewContainer1 d-flex flex-column justify-content-center align-items-center rounded h-100 py-3 px-1"
          >
            <IoDocument size={22} />
            <div className="fw-bold mt-1">25</div>
            <div
              className="text-center lh-sm"
              style={{ fontSize: "11px", letterSpacing: "-0.5px" }}
            >
              Appointment
            </div>
          </div>
        </div>

        {/* SECOND: Patient */}
        <div className="col-6">
          <div
            className="activityOverViewContainer2 d-flex flex-column justify-content-center align-items-center rounded h-100 py-3 px-1"
          >
            <IoPeople size={22} />
            <div className="fw-bold mt-1">50</div>
            <div className="text-center lh-sm" style={{ fontSize: "11px" }}>
              Patient
            </div>
          </div>
        </div>

        {/* THIRD: Medicine Sold */}
        <div className="col-6">
          <div
            className="activityOverViewContainer3 d-flex flex-column justify-content-center align-items-center rounded h-100 py-3 px-1"
          >
            <RiMedicineBottleFill size={22} />
            <div className="fw-bold mt-1">800</div>
            <div className="text-center lh-sm" style={{ fontSize: "11px" }}>
              Medicine Sold
            </div>
          </div>
        </div>

        {/* FOURTH: Education Content */}
        <div className="col-6">
          <div
            className="activityOverViewContainer4 d-flex flex-column justify-content-center align-items-center rounded h-100 py-3 px-1"
          >
            <VscBook size={22} />
            <div className="fw-bold mt-1">30</div>
            <div className="text-center lh-sm" style={{ fontSize: "11px" }}>
              Education Content
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityOverView;
