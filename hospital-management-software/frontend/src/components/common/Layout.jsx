
import React from 'react';
import SideNav from './SideNav';
import Header from './Header';

const Layout = ({ children, pageTitle }) => {
  return (
    // vh-100 ensures the app takes full viewport height
    <div className="d-flex vh-100 overflow-hidden">

      {/* Sidebar Wrapper: Doesn't shrink, stays at width defined in SideNav */}
      <div className="h-100" style={{ flexShrink: 0 }}>
        <SideNav />
      </div>

      {/* Main Content: Grows to fill remaining space (flex-grow-1) */}
      <div className="d-flex flex-column flex-grow-1 bg-light h-100" style={{ overflowY: "auto" }}>
        <Header title={pageTitle} />

        <div className="p-3">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
