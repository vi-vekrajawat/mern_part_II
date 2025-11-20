import React, { useState, useEffect } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  const dealsData = [
    {
      id: 1,
      client: "Chandan Katla",
      clientInitials: "CK",
      dealName: "Chandan Deal",
      dealBudget: 5000,
      assignee: "Michael Speed",
      assigneeInitials: "MS",
      status: "Negotiating",
      date: "2025-03-15",
    },
    {
      id: 2,
      client: "michael speed",
      clientInitials: "MS",
      dealName: "some deal 4",
      dealBudget: 7000,
      assignee: "Michael Speed",
      assigneeInitials: "MS",
      status: "Negotiating",
      date: "2025-04-20",
    },
    {
      id: 3,
      client: "Kiosk Black",
      clientInitials: "KB",
      dealName: "Kiosk Project",
      dealBudget: 50000,
      assignee: "Vivek Sharma",
      assigneeInitials: "VS",
      status: "Kickback",
      date: "2025-02-10",
    },
    {
      id: 4,
      client: "Aqua Solutions",
      clientInitials: "AS",
      dealName: "Water Management",
      dealBudget: 25000,
      assignee: "Michael Speed",
      assigneeInitials: "MS",
      status: "Drafting",
      date: "2024-12-05",
    },
    {
      id: 5,
      client: "Tech Innovations",
      clientInitials: "TI",
      dealName: "AI Integration",
      dealBudget: 80000,
      assignee: "Vivek Sharma",
      assigneeInitials: "VS",
      status: "Negotiating",
      date: "2025-05-30",
    },
  ];

  const statusGroups = [
    { status: "Negotiating", color: "#FFF0F5" },
    { status: "Kickback", color: "#FFF8E1" },
    { status: "Closed/Won", color: "#F0F8FF" },
    { status: "Closed/Lost", color: "#FFF5F5" },
    { status: "Drafting", color: "#F0F8FF" },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("2025-01-01");
  const [endDate, setEndDate] = useState("2025-12-31");
  const [openStatuses, setOpenStatuses] = useState({
    Negotiating: true,
    Kickback: true,
  });

  const filteredDeals = dealsData.filter((deal) => {
    const matchesSearch =
      deal.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.dealName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDate =
      (!startDate || deal.date >= startDate) &&
      (!endDate || deal.date <= endDate);

    return matchesSearch && matchesDate;
  });

  const totalDeals = filteredDeals.length;
  const totalRevenue = filteredDeals.reduce(
    (sum, deal) => sum + deal.dealBudget,
    0
  );

  const toggleStatus = (status) => {
    setOpenStatuses((prev) => ({
      ...prev,
      [status]: !prev[status],
    }));
  };

  const clearFilters = () => {
    setSearchTerm("");
    setStartDate("2025-01-01");
    setEndDate("2025-12-31");
  };

  return (
    <div className="main-content">
      {/* Header */}
      <div className="header">
        <div className="logo">
          <div className="logo-top">ROSTER</div>
          <div className="logo-bottom">GRID</div>
        </div>

        <div className="nav-container">
          <div className="nav-item">Dashboard</div>
          <div className="nav-item">Roster ▼</div>
          <div className="nav-item">Communications ▼</div>
          <div className="nav-item active">CRM ▼</div>
          <div className="nav-item">Contracts ▼</div>
          <div className="nav-item">Settings ▼</div>
          <div className="nav-item">More ▼</div>
        </div>

        <div className="user-section">
          <span>🔔</span>
          <span>Michael</span>
          <div className="avatar">M</div>
        </div>
      </div>

      {/* Welcome */}
      <div className="welcome-section">
        <div className="welcome-text">Welcome!</div>
        <h1 className="title">
          Manage your <span className="title-highlight">Deals</span>
        </h1>
        <button className="btn-primary">Get Started</button>
      </div>

      {/* Dashboard */}
      <div className="dashboard-card">
        <div className="tabs-row">
          <button className="tab-button active">My Deals</button>
          <button className="tab-button">All Clients</button>
          <button className="clear-btn" onClick={clearFilters}>
            ✕ Clear
          </button>
        </div>

        <div className="filter-bar">
          <div className="filter-left">
            <div className="view-tabs">
              <button className="view-tab active">▤ Pipeline</button>
              <button className="view-tab">☰ List</button>
            </div>
            <div className="summary-text">
              Total Deals: <span className="highlight">{totalDeals}</span> & Total
              Revenue: <span className="highlight">${totalRevenue}</span>
            </div>
          </div>

          <div className="filter-right">
            <input
              type="text"
              className="search-input"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="date-label">From:</span>
            <input
              type="date"
              className="date-input"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <span className="date-label">To:</span>
            <input
              type="date"
              className="date-input"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
            <button className="active-deals-btn">Active Deals</button>
          </div>
        </div>

        {/* Table */}
        <div className="table-container">
          <div className="table-header">
            <div>Client</div>
            <div>Deal Name</div>
            <div>Deal budget</div>
            <div>Assignee</div>
            <div></div>
          </div>

          {statusGroups.map((group) => {
            const groupDeals = filteredDeals.filter(
              (d) => d.status === group.status
            );
            const totalRevenue = groupDeals.reduce(
              (sum, deal) => sum + deal.dealBudget,
              0
            );
            const isOpen = openStatuses[group.status];

            return (
              <div className="status-group" key={group.status}>
                <div
                  className="status-header"
                  style={{ background: group.color }}
                  onClick={() => toggleStatus(group.status)}
                >
                  <span className="status-name">{group.status}</span>
                  <span className="status-count">{groupDeals.length}</span>
                  <span className="status-revenue">${totalRevenue}</span>
                  <span className="arrow">
                    {isOpen ? "▲" : "▼"}
                  </span>
                </div>

                {isOpen && (
                  <div className="deals-container">
                    {groupDeals.length === 0 ? (
                      <div className="empty-state">
                        No deals found in this stage.
                      </div>
                    ) : (
                      groupDeals.map((deal) => (
                        <div
                          key={deal.id}
                          className={`deal-row ${deal.status
                            .toLowerCase()
                            .replace(/\//g, "")}`}
                        >
                          <div className="client-cell">
                            <div className="client-avatar">
                              {deal.clientInitials}
                            </div>
                            <div className="client-info">
                              <div className="client-name">{deal.client}</div>
                              <div className="client-assignee">
                                {deal.assignee.split(" ")[0].toLowerCase()}
                              </div>
                            </div>
                          </div>
                          <div className="deal-name">{deal.dealName}</div>
                          <div className="deal-budget">
                            ${deal.dealBudget.toLocaleString()}
                          </div>
                          <div className="assignee-cell">
                            <div className="assignee-avatar">
                              {deal.assigneeInitials}
                            </div>
                          </div>
                          <div className="action-cell">
                            <button className="action-btn">◻</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
