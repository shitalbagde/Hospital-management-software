import React from "react";
import { IoIosNotifications } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const Header = ({ title }) => {
  return (
    <div className="d-flex justify-content-between align-items-center px-2 py-2 bg-color">
      <div>
        <h3>{title}</h3>
      </div>

      <div className="d-flex align-items-center">
        <div className="me-2">
          <IoIosNotifications size={30} />
        </div>

        {/* Profile Image */}
        <div className="d-flex align-items-center">
          <CgProfile size={20}
 style={{
              width: "30px",
              height: "40px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <div className="ms-2">
            <div>Shital Bagde</div>
            <div>Admin</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
