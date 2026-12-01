import React, { useState } from "react";

const NavIcon = ({ name }) => {
  const icons = {
    Dashboard: <><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/></>,
    Students: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-4M16 3.13a4 4 0 0 1 0 7.75"/></>,
    Faculty: <><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M17 3a4 4 0 0 1 0 8M22 21v-2a7 7 0 0 0-3-5.74"/></>,
    Courses: <><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M5 9v7c4 4 10 4 14 0V9"/></>,
    Attendance: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15l3 3 5-5"/></>,
    Examinations: <><path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="m16 3 5 5-10 10-5 1 1-5 9-9Z"/></>,
    Reports: <><path d="M3 3v18h18"/><path d="m7 14 4-4 4 4 6-7"/></>,
    Finance: <><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M7 15h3"/></>,
    Library: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></>,
    Settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a8 8 0 0 0 0-6l1.5-1.2-1.5-2.6-1.9.6a8 8 0 0 0-5-2l-.4-1.8h-3l-.4 1.8a8 8 0 0 0-5 2l-1.9-.6-1.5 2.6L2.8 9a8 8 0 0 0 0 6l-1.5 1.2 1.5 2.6 1.9-.6a8 8 0 0 0 5 2l.4 1.8h3l.4-1.8a8 8 0 0 0 5-2l1.9.6 1.5-2.6Z"/></>,
    Notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    "User Management": <><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M19 8v6M22 11h-6"/></>
  };

  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      {icons[name] || icons.Dashboard}
    </svg>
  );
};

const SmallIcon = ({ type }) => {
  const icons = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    students: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-4M16 3.13a4 4 0 0 1 0 7.75"/></>,
    faculty: <><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M17 3a4 4 0 0 1 0 8M22 21v-2a7 7 0 0 0-3-5.74"/></>,
    courses: <><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M7 15h4"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15l3 3 5-5"/></>,
    reports: <><path d="M3 3v18h18"/><path d="m7 14 4-4 4 4 6-7"/></>,
    institute: <><path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h1m4 0h1m-6 4h1m4 0h1m-5 7v-4h4v4"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M17 8h5m-2.5-2.5v5"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    dollar: <><path d="M12 2v20M17 5H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H6"/></>
  };

  return (
    <svg width="25" height="25" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.9"
      strokeLinecap="round" strokeLinejoin="round">
      {icons[type] || icons.reports}
    </svg>
  );
};

const navItems = [
  "Dashboard", "Students", "Faculty", "Courses",
  "Attendance", "Examinations", "Reports",
  "Finance", "Library", "User Management", "Settings"
];

const stats = [
  {
    title: "Total Students",
    value: "1,250",
    change: "+12%",
    color: "blue",
    icon: "students",
    points: "0,49 15,39 28,43 40,30 53,34 66,20 79,26 91,8 100,3"
  },
  {
    title: "Total Faculty",
    value: "120",
    change: "+5%",
    color: "purple",
    icon: "faculty",
    points: "0,48 13,42 25,36 38,40 50,25 63,31 76,14 88,19 100,3"
  },
  {
    title: "Total Courses",
    value: "48",
    change: "+2%",
    color: "orange",
    icon: "courses",
    points: "0,48 13,43 26,29 38,36 51,17 63,24 76,11 88,16 100,3"
  },
  {
    title: "Attendance Rate",
    value: "96.5%",
    change: "+1.2%",
    color: "green",
    icon: "calendar",
    points: "0,49 14,39 27,42 40,30 53,35 66,19 79,25 91,9 100,3"
  }
];

const chartData = {
  "This Month": {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Today"],
    pointLabels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Today"],
    studentCounts: [800, 850, 920, 880, 1050, 1250],
    facultyCounts: [80, 90, 85, 100, 110, 120]
  },
  "Last 3 Months": {
    labels: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
    pointLabels: ["September", "October", "November", "December", "January", "February"],
    studentCounts: [650, 720, 790, 900, 1080, 1250],
    facultyCounts: [65, 75, 80, 90, 105, 120]
  },
  "This Year": {
    labels: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"],
    pointLabels: ["January", "March", "May", "July", "September", "November"],
    studentCounts: [450, 580, 700, 850, 1020, 1250],
    facultyCounts: [45, 55, 70, 85, 100, 120]
  }
};

const activities = [
  { title: "New Student Registration", description: "A new student has been registered", time: "10 min ago", icon: "students", color: "blue" },
  { title: "Faculty Updated", description: "Faculty profile has been updated", time: "30 min ago", icon: "faculty", color: "orange" },
  { title: "New Course Added", description: "New course added successfully", time: "1 hour ago", icon: "book", color: "blue" },
  { title: "Attendance Updated", description: "Today's attendance completed", time: "2 hours ago", icon: "calendar", color: "orange" }
];

const quickActions = [
  ["plus", "Add Student", "Students"],
  ["users", "Add Faculty", "Faculty"],
  ["book", "Add Course", "Courses"],
  ["calendar", "Attendance", "Attendance"],
  ["reports", "Reports", "Reports"],
  ["dollar", "Finance", "Finance"]
];

const events = [
  { day: "05", month: "DEC", title: "Semester Examination", description: "Computer Science Department", time: "09:30 AM" },
  { day: "12", month: "DEC", title: "Faculty Meeting", description: "Main Conference Hall", time: "11:00 AM" },
  { day: "18", month: "DEC", title: "Annual Sports Day", description: "College Ground", time: "09:00 AM" }
];

const App = () => {
  const [active, setActive] = useState("Dashboard");
  const [period, setPeriod] = useState("This Month");
  const [hoverIndex, setHoverIndex] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  const currentChart = chartData[period];

  const chartPoints = currentChart.studentCounts.map((value, i) => ({
    x: 40 + i * 130,
    studentY: 160 - (value / 1400) * 130,
    facultyY: 160 - (currentChart.facultyCounts[i] / 140) * 130
  }));

  const handleChartMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 700;
    const index = Math.max(0, Math.min(5, Math.round((x - 40) / 130)));

    setHoverIndex(index);
    setTooltipPosition({
      x: (chartPoints[index].x / 700) * rect.width,
      y: Math.min(
        (chartPoints[index].studentY / 180) * rect.height,
        (chartPoints[index].facultyY / 180) * rect.height
      )
    });
  };

  const handleChartTouch = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const touch = event.touches[0];
    const x = ((touch.clientX - rect.left) / rect.width) * 700;
    const index = Math.max(0, Math.min(5, Math.round((x - 40) / 130)));

    setHoverIndex(index);
    setTooltipPosition({
      x: (chartPoints[index].x / 700) * rect.width,
      y: Math.min(
        (chartPoints[index].studentY / 180) * rect.height,
        (chartPoints[index].facultyY / 180) * rect.height
      )
    });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', sans-serif;
          background: #f0f3ff;
          color: #10214d;
        }

        button {
          font-family: inherit;
          cursor: pointer;
        }

        .app {
          display: flex;
          min-height: 100vh;
          width: 100%;
        }

        .sidebar {
          width: 225px;
          min-width: 225px;
          background: linear-gradient(180deg,#10265c,#0a1d4b 58%,#07183e);
          color: white;
          padding: 22px 16px 14px;
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          z-index: 20;
        }

        .logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 24px;
          font-weight: 800;
          padding: 5px 3px 35px;
          letter-spacing: -1px;
        }

        .logo-icon {
          width: 43px;
          height: 39px;
          flex-shrink: 0;
        }

        .logo > span:last-child span {
          color: #ffbd3c;
        }

        .college-card {
          background: linear-gradient(145deg,#132e68,#10265a);
          border-radius: 15px;
          overflow: hidden;
          margin-bottom: 18px;
          border: 1px solid #29477f;
          padding-bottom: 12px;
          box-shadow: 0 5px 18px #0003;
          flex-shrink: 0;
        }

        .college-image-wrap {
          height: 90px;
          width: 100%;
          flex-shrink: 0;
          background: linear-gradient(135deg,#2563eb,#12275d);
          overflow: hidden;
        }

        .college-image {
          display: block;
          height: 100%;
          width: 100%;
          object-fit: cover;
        }

        .college-name {
          font-size: 16px;
          font-weight: 700;
          text-align: center;
          margin-top: 7px;
        }

        .college-location {
          font-size: 12px;
          color: #d0dbf7;
          text-align: center;
          margin-top: 4px;
        }

        .active-status {
          color: #4ce38d;
          text-align: center;
          font-size: 12px;
          font-weight: 700;
          margin-top: 8px;
        }

        .nav-list {
          display: flex;
          flex-direction: column;
          gap: 5px;
          flex-shrink: 0;
          margin-bottom: 16px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 10px 12px;
          border: none;
          background: transparent;
          color: #e8edff;
          border-radius: 10px;
          font-size: 14px;
          text-align: left;
          transition: .25s;
          width: 100%;
        }

        .nav-item:hover {
          background: #244a91;
          color: white;
        }

        .nav-item.active {
          background: linear-gradient(100deg,#2563eb,#4778ff);
          box-shadow: 0 4px 14px #2563eb55;
          color: white;
        }

        .nav-icon {
          width: 23px;
          height: 23px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .ai-card {
          margin-top: auto;
          flex-shrink: 0;
          min-height: 96px;
          background: linear-gradient(120deg,#1746a6,#12275d);
          border: 1px solid #3155a0;
          border-radius: 14px;
          padding: 11px 12px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 5px 15px #0002;
        }

        .ai-card h4,
        .ai-card p {
          position: relative;
          z-index: 2;
        }

        .ai-card h4 { font-size: 14px; }

        .ai-card p {
          font-size: 11px;
          margin-top: 3px;
          color: #e3ebff;
          line-height: 1.35;
        }

        .robot {
          position: absolute;
          right: 1px;
          bottom: -5px;
          width: 78px;
          height: 100px;
          z-index: 1;
        }

        .robot svg {
          width: 100%;
          height: 100%;
        }

        .ai-button {
          background: linear-gradient(100deg,#ffca49,#ffad27);
          color: #14244a;
          border: none;
          border-radius: 20px;
          padding: 6px 13px;
          margin-top: 7px;
          font-size: 11px;
          font-weight: 800;
          position: relative;
          z-index: 3;
          box-shadow: 0 3px 8px #0003;
        }

        .sidebar-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 5px;
          color: #c2cde8;
          font-size: 9px;
          padding-top: 18px;
          white-space: nowrap;
        }

        .main {
          flex: 1;
          min-width: 0;
          padding: 0 20px 22px;
          overflow: hidden;
        }

        .topbar {
          height: 74px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        /* SVG rainbow decoration */
        .topbar-rainbow {
          position: absolute;
          top: -112px;
          right: 72px;
          width: 430px;
          height: 190px;
          z-index: 0;
          pointer-events: none;
        }

        .topbar-rainbow path {
          fill: none;
          stroke-linecap: round;
        }

        .search-box {
          width: min(540px,52%);
          height: 43px;
          background: #e5eafd;
          border-radius: 30px;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 0 19px;
          position: relative;
          z-index: 2;
        }

        .search-box svg {
          width: 21px;
          height: 21px;
          color: #24385e;
          flex-shrink: 0;
        }

        .search-box input {
          background: transparent;
          border: none;
          outline: none;
          width: 100%;
          color: #10214d;
          font-size: 13px;
        }

        .top-right {
          display: flex;
          align-items: center;
          gap: 20px;
          z-index: 2;
        }

        .notification {
          position: relative;
          cursor: pointer;
          color: #182b53;
          display: flex;
          align-items: center;
          padding: 8px;
        }

        .notification small {
          position: absolute;
          top: 0;
          right: 0;
          background: #ef334b;
          color: white;
          border-radius: 50%;
          width: 18px;
          height: 18px;
          font-size: 10px;
          display: grid;
          place-items: center;
          border: 2px solid #fff;
        }

        .profile {
          display: flex;
          align-items: center;
          gap: 11px;
          border-left: 1px solid #dce2f5;
          padding-left: 17px;
        }

        .avatar {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid white;
        }

        .profile h4 {
          font-size: 14px;
          color: #12234c;
        }

        .profile p {
          font-size: 11px;
          color: #68799e;
          margin-top: 3px;
        }

        .profile-arrow {
          border: none;
          background: none;
          color: #10214d;
          font-size: 18px;
        }

        .hero {
          min-height: 185px;
          border-radius: 17px;
          padding: 26px;
          background:
            linear-gradient(90deg,
              rgba(238,243,255,.99) 0%,
              rgba(238,243,255,.96) 33%,
              rgba(238,243,255,.65) 47%,
              rgba(238,243,255,.03) 76%),
            url('https://images.unsplash.com/photo-1562774053-701939374585?w=1400&auto=format&fit=crop&q=85') center 48%/cover;
          display: flex;
          align-items: center;
          margin-bottom: 14px;
          overflow: hidden;
          box-shadow: 0 3px 10px #244b9910;
        }

        .hero-content { max-width: 490px; }

        .welcome {
          color: #2862d8;
          font-size: 16px;
          font-weight: 700;
          margin-bottom: 7px;
        }

        .hero h1 {
          font-size: clamp(25px,3vw,39px);
          line-height: 1.13;
          letter-spacing: -1.5px;
          color: #102451;
          font-weight: 800;
        }

        .hero h1 .talent-blue { color: #2864e8; }
        .hero h1 .talent-yellow { color: #f2ad2e; }

        .hero-description {
          font-size: 14px;
          margin-top: 12px;
          font-weight: 600;
          color: #263758;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 13px;
          margin-bottom: 14px;
        }

        .stat-card {
          background: white;
          border-radius: 14px;
          min-height: 105px;
          padding: 15px;
          display: flex;
          align-items: center;
          gap: 13px;
          box-shadow: 0 3px 9px #243d7510;
          min-width: 0;
          border: 1px solid #edf0fb;
        }

        .stat-icon {
          width: 65px;
          height: 65px;
          min-width: 65px;
          display: grid;
          place-items: center;
          border-radius: 50%;
        }

        .blue .stat-icon { background: #e7efff; color: #2864ed; }
        .purple .stat-icon { background: #f0eaff; color: #7745e9; }
        .orange .stat-icon { background: #fff3df; color: #f4a329; }
        .green .stat-icon { background: #e3f7ed; color: #20b77b; }

        .stat-info { min-width: 0; flex: 1; }

        .stat-info h4 {
          font-size: 13px;
          color: #283b64;
          white-space: nowrap;
        }

        .stat-info h2 {
          font-size: 27px;
          margin-top: 3px;
          color: #10214d;
        }

        .stat-info p {
          font-size: 13px;
          color: #1da967;
          font-weight: 700;
          margin-top: 2px;
        }

        .mini-chart {
          width: 75px;
          height: 48px;
          align-self: flex-end;
          flex-shrink: 0;
          overflow: visible;
        }

        .blue .mini-chart { color: #3268f5; }
        .purple .mini-chart { color: #8054e9; }
        .orange .mini-chart { color: #f1ad35; }
        .green .mini-chart { color: #2dbb80; }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 1.85fr 1fr;
          gap: 13px;
          margin-bottom: 14px;
          align-items: stretch;
        }

        .panel {
          background: white;
          border-radius: 15px;
          padding: 17px 18px;
          box-shadow: 0 3px 10px rgba(36,61,117,.08);
          min-width: 0;
          border: 1px solid #e9eefb;
        }

        .panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 15px;
        }

        .panel-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 17px;
          font-weight: 800;
          color: #102451;
          white-space: nowrap;
        }

        .panel-title > span {
          color: #2864ed;
          font-size: 23px;
          display: flex;
        }

        .view-link {
          border: none;
          background: transparent;
          color: #2864d9;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .filters {
          display: flex;
          gap: 3px;
          background: #f7f8fc;
          border-radius: 25px;
          padding: 3px;
          border: 1px solid #edf0f7;
        }

        .filters button {
          border: none;
          background: transparent;
          padding: 8px 12px;
          border-radius: 22px;
          color: #435474;
          font-size: 11px;
          font-weight: 600;
          white-space: nowrap;
        }

        .filters button.selected {
          background: #3268ed;
          color: white;
          box-shadow: 0 2px 6px #3268ed35;
        }

        .chart-legend {
          display: flex;
          justify-content: flex-end;
          gap: 20px;
          font-size: 12px;
          margin-bottom: 3px;
          color: #506181;
          padding-right: 5px;
        }

        .legend-dot {
          display: inline-block;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          margin-right: 6px;
        }

        .chart {
          width: 100%;
          height: 190px;
          position: relative;
          overflow: visible;
          touch-action: pan-y;
        }

        .chart svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .chart-label {
          font-size: 11px;
          fill: #52668e;
        }

        .grid-line {
          stroke: #e9edf7;
          stroke-width: 1;
        }

        .chart-point {
          cursor: crosshair;
          transition: r .15s;
        }

        .chart-point:hover { r: 6; }

        .chart-tooltip {
          position: absolute;
          z-index: 50;
          min-width: 165px;
          padding: 12px 14px;
          background: #fff;
          border: 1px solid #dce6ff;
          border-radius: 11px;
          box-shadow: 0 6px 22px rgba(30,65,130,.18);
          pointer-events: none;
          transform: translate(-50%, -110%);
        }

        .chart-tooltip h4 {
          font-size: 12px;
          color: #102451;
          margin-bottom: 9px;
          padding-bottom: 7px;
          border-bottom: 1px solid #edf0f8;
        }

        .tooltip-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          font-size: 11px;
          margin-top: 7px;
        }

        .tooltip-label {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #647394;
        }

        .tooltip-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .tooltip-value {
          font-weight: 800;
          color: #172c55;
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .activity-item {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 10px 0;
          position: relative;
          border-bottom: 1px solid #edf0f7;
          min-height: 50px;
        }

        .activity-item:last-child { border-bottom: none; }

        .activity-item::before {
          content: "";
          position: absolute;
          left: 5px;
          top: -11px;
          bottom: -11px;
          width: 1.5px;
          background: #e4eaf6;
          z-index: 0;
        }

        .activity-item:first-child::before { top: 25px; }
        .activity-item:last-child::before { bottom: 25px; }

        .timeline-dot {
          width: 11px;
          height: 11px;
          min-width: 11px;
          border-radius: 50%;
          position: relative;
          z-index: 2;
          margin-right: 1px;
        }

        .timeline-dot.blue { background: #3268ed; }
        .timeline-dot.orange { background: #ffb32e; }

        .activity-icon {
          width: 37px;
          height: 37px;
          min-width: 37px;
          border-radius: 50%;
          display: grid;
          place-items: center;
        }

        .activity-icon.blue { background: #edf3ff; color: #2864ed; }
        .activity-icon.orange { background: #fff4e1; color: #efa52b; }

        .activity-text { flex: 1; min-width: 0; }

        .activity-text h4 {
          font-size: 12px;
          font-weight: 750;
          color: #14264f;
        }

        .activity-text p {
          font-size: 11px;
          color: #68799c;
          margin-top: 4px;
          overflow-wrap: anywhere;
        }

        .activity-time {
          font-size: 11px;
          color: #69799b;
          white-space: nowrap;
          align-self: flex-start;
          margin-top: 4px;
        }

        .bottom-grid {
          display: grid;
          grid-template-columns: 1.25fr 1.15fr 1.15fr;
          gap: 13px;
        }

        .institute-content {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .institute-image {
          width: 36%;
          height: 90px;
          border-radius: 10px;
          object-fit: cover;
        }

        .institute-info { flex: 1; min-width: 0; }

        .institute-info h3 {
          font-size: 16px;
          display: flex;
          align-items: center;
          gap: 7px;
          flex-wrap: wrap;
        }

        .verified {
          background: #dcf7e8;
          color: #159957;
          border-radius: 20px;
          padding: 4px 8px;
          font-size: 10px;
        }

        .institute-info p {
          color: #53668e;
          font-size: 12px;
          margin-top: 8px;
          overflow-wrap: anywhere;
        }

        .institute-footer {
          display: grid;
          grid-template-columns: 1.3fr 1fr .6fr;
          border-top: 1px solid #edf0f7;
          margin-top: 12px;
          padding-top: 10px;
          gap: 8px;
        }

        .institute-footer div {
          border-right: 1px solid #edf0f7;
          padding-right: 5px;
        }

        .institute-footer div:last-child { border: none; }

        .institute-footer small {
          display: block;
          font-size: 10px;
          color: #627396;
        }

        .institute-footer strong {
          display: block;
          font-size: 11px;
          margin-top: 3px;
        }

        .quick-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 7px;
        }

        .quick-item {
          border: 1px solid #e5ebfa;
          border-radius: 12px;
          background: #f0f4ff;
          min-height: 69px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          color: #102451;
          transition: .2s;
          padding: 7px 3px;
        }

        .quick-item:hover {
          background: #dce7ff;
          transform: translateY(-3px);
        }

        .quick-item span {
          color: #2864ed;
          display: grid;
          place-items: center;
        }

        .quick-item strong { font-size: 11px; }

        .event-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .event-item {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 6px;
          border: 1px solid #edf0fa;
          border-radius: 9px;
          min-width: 0;
        }

        .event-date {
          min-width: 48px;
          height: 46px;
          border-radius: 8px;
          background: #eaf0ff;
          color: #2458d5;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .event-date strong { font-size: 17px; }
        .event-date small { font-size: 10px; font-weight: 700; }

        .event-info { flex: 1; min-width: 0; }
        .event-info h4 { font-size: 12px; }

        .event-info p {
          color: #66799f;
          font-size: 11px;
          margin-top: 3px;
        }

        .event-time {
          font-size: 11px;
          white-space: nowrap;
          color: #344a73;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .mobile-menu {
          display: none;
          background: #245ee8;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 23px;
          width: 40px;
          height: 40px;
        }

        .sidebar-overlay { display: none; }

        /* ============ LARGE DESKTOP (1600px+) ============ */
        @media (min-width: 1600px) {
          .sidebar { width: 250px; min-width: 250px; }
          .main { padding: 0 32px 28px; }
          .stats-grid,
          .dashboard-grid,
          .bottom-grid { gap: 18px; }
          .hero { min-height: 210px; padding: 32px; }
          .chart { height: 220px; }
        }

        /* ============ LAPTOP (1101px - 1280px) ============ */
        @media (max-width: 1280px) {
          .sidebar { width: 205px; min-width: 205px; padding: 20px 12px 12px; }
          .main { padding: 0 16px 20px; }
          .stat-card { gap: 10px; padding: 13px; }
          .stat-icon { width: 54px; height: 54px; min-width: 54px; }
          .stat-icon svg { width: 22px; height: 22px; }
          .stat-info h2 { font-size: 24px; }
          .mini-chart { width: 60px; height: 42px; }
          .filters button { padding: 7px 10px; }
          .bottom-grid { grid-template-columns: 1.2fr 1fr 1.1fr; }
        }

        /* ============ SMALL LAPTOP / LARGE TABLET LANDSCAPE (1025px - 1100px) ============ */
        @media (max-width: 1100px) {
          .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .dashboard-grid { grid-template-columns: 1.5fr 1fr; }
          .bottom-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .bottom-grid > :last-child { grid-column: span 2; }
          .mini-chart { width: 75px; height: 48px; }
        }

        /* ============ TABLET (769px - 1024px) : sidebar becomes drawer ============ */
        @media (max-width: 1024px) {
          .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            width: 240px;
            min-width: 240px;
            height: 100vh;
            height: 100dvh;
            overflow-y: auto;
            transform: translateX(-100%);
            transition: transform .3s ease;
            z-index: 30;
          }

          .sidebar.show {
            transform: translateX(0);
            box-shadow: 8px 0 30px rgba(7, 24, 62, .35);
          }

          .sidebar-overlay {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(7, 24, 62, .55);
            z-index: 25;
          }

          .main { width: 100%; padding: 0 18px 22px; }
          .mobile-menu { display: block; flex-shrink: 0; }

          .dashboard-grid { grid-template-columns: 1fr; }
          .search-box { width: min(55%, 460px); }
          .chart { height: 210px; }
          .hero { min-height: 190px; }
          .topbar-rainbow { right: 45px; width: 340px; }
        }

        /* ============ TABLET PORTRAIT / LARGE MOBILE (601px - 768px) ============ */
        @media (max-width: 768px) {
          .main { padding: 0 14px 20px; }
          .topbar { height: 70px; gap: 10px; }
          .search-box { flex: 1; width: auto; max-width: none; }
          .profile p { display: none; }

          .hero { padding: 22px 18px; min-height: 175px; background-position: 65% center; }
          .hero h1 { font-size: clamp(24px, 5vw, 32px); letter-spacing: -1px; }

          .stats-grid { gap: 10px; }
          .mini-chart { display: none; }

          .bottom-grid { grid-template-columns: 1fr; }
          .bottom-grid > :last-child { grid-column: auto; }

          .panel-header { flex-wrap: wrap; }
          .chart { height: 190px; }
        }

        /* ============ MOBILE (max 600px) ============ */
        @media (max-width: 600px) {
          .main { padding: 0 12px 18px; }
          .topbar { height: 64px; gap: 8px; }
          .topbar-rainbow { width: 270px; height: 140px; right: 40px; top: -82px; }

          .search-box { height: 40px; padding: 0 12px; gap: 8px; }
          .search-box input { font-size: 12px; }
          .search-box svg { width: 18px; height: 18px; }

          .top-right { gap: 4px; }
          .profile { padding-left: 8px; gap: 6px; }
          .profile > div { display: none; }
          .profile-arrow { display: none; }
          .avatar { width: 36px; height: 36px; }

          .hero { padding: 20px 16px; min-height: 165px; margin-bottom: 12px; }
          .hero h1 { font-size: 24px; }
          .welcome { font-size: 13px; }
          .hero-description { font-size: 12px; max-width: 260px; }

          .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-bottom: 12px; }
          .stat-card { padding: 11px; min-height: 92px; gap: 8px; }
          .stat-icon { width: 40px; height: 40px; min-width: 40px; }
          .stat-icon svg { width: 20px; height: 20px; }
          .stat-info h4 { font-size: 11px; white-space: normal; }
          .stat-info h2 { font-size: 20px; }
          .stat-info p { font-size: 11px; }

          .dashboard-grid, .bottom-grid { gap: 12px; margin-bottom: 12px; }
          .panel { padding: 14px; border-radius: 13px; }
          .panel-title { font-size: 15px; }

          .filters { width: 100%; justify-content: space-between; }
          .filters button { flex: 1; padding: 7px 4px; font-size: 10px; }
          .chart-legend { justify-content: flex-start; font-size: 11px; }
          .chart { height: 170px; }
          .chart-tooltip { min-width: 140px; padding: 9px 10px; }

          .activity-item { gap: 9px; }
          .activity-icon { width: 33px; height: 33px; min-width: 33px; }
          .activity-text h4 { font-size: 12px; }
          .activity-text p { font-size: 10px; }
          .activity-time { font-size: 10px; }

          .institute-content { flex-direction: column; align-items: stretch; }
          .institute-image { width: 100%; height: 130px; }
          .institute-footer { grid-template-columns: 1fr 1fr; }
          .institute-footer div:nth-child(2) { border-right: none; }
          .institute-footer div:last-child { grid-column: span 2; border-top: 1px solid #edf0f7; padding-top: 8px; }

          .quick-grid { grid-template-columns: repeat(3, 1fr); gap: 6px; }
          .quick-item { min-height: 64px; }
          .event-time { font-size: 10px; }
        }

        /* ============ SMALL MOBILE (max 420px) ============ */
        @media (max-width: 420px) {
          .sidebar { width: 82vw; min-width: 0; max-width: 280px; }
          .hero h1 { font-size: 22px; }
          .hero-description { font-size: 11px; max-width: 220px; }

          .stat-info h2 { font-size: 18px; }
          .stat-info h4 { font-size: 10px; }

          .panel-title { font-size: 14px; }
          .view-link { font-size: 11px; }

          .event-item { gap: 7px; padding: 6px; flex-wrap: wrap; }
          .event-date { min-width: 44px; height: 42px; }
          .event-time { width: 100%; padding-left: 51px; }
        }

        /* ============ TINY MOBILE (max 360px) ============ */
        @media (max-width: 360px) {
          .stats-grid { grid-template-columns: 1fr; }
          .search-box { display: none; }
          .topbar { justify-content: space-between; }
          .quick-grid { grid-template-columns: repeat(2, 1fr); }
        }

        /* ============ PHONE LANDSCAPE ============ */
        @media (max-height: 500px) and (orientation: landscape) {
          .sidebar { padding-top: 12px; }
          .logo { padding-bottom: 14px; }
          .college-image-wrap { height: 60px; }
          .college-card { margin-bottom: 10px; }
          .hero { min-height: 140px; }
        }

        /* ============ TOUCH DEVICES ============ */
        @media (hover: none) {
          .quick-item:hover { transform: none; }
          .nav-item:hover { background: transparent; }
          .nav-item.active:hover { background: linear-gradient(100deg,#2563eb,#4778ff); }
        }
      `}</style>

      <div className="app">

        {menuOpen && (
          <div className="sidebar-overlay" onClick={() => setMenuOpen(false)} />
        )}

        <aside className={`sidebar ${menuOpen ? "show" : ""}`}>

          <div className="logo">
            <svg className="logo-icon" viewBox="0 0 48 42" fill="none">
              <path d="M3 13L24 3L45 13L24 23L3 13Z" fill="white"/>
              <path d="M10 18V27L24 35L38 27V18L24 25L10 18Z" fill="white"/>
              <path d="M42 15V27" stroke="#FFBD3C" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="42" cy="30" r="2.5" fill="#FFBD3C"/>
            </svg>
            <span>Talent<span>OS</span></span>
          </div>

          <div className="college-card">
            <div className="college-image-wrap">
              <img
                className="college-image"
                src="https://images.unsplash.com/photo-1562774053-701939374585?w=500&auto=format&fit=crop"
                alt="PMC College"
                loading="eager"
                referrerPolicy="no-referrer"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
            <div className="college-name">PMC College</div>
            <div className="college-location">Hosur, Tamil Nadu</div>
            <div className="active-status">● Active</div>
          </div>

          <nav className="nav-list">
            {navItems.map(name => (
              <button
                key={name}
                className={`nav-item ${active === name ? "active" : ""}`}
                onClick={() => {
                  setActive(name);
                  setMenuOpen(false);
                }}
              >
                <span className="nav-icon">
                  <NavIcon name={name}/>
                </span>
                {name}
              </button>
            ))}
          </nav>

          <div className="ai-card">
            <h4>TalentOS AI</h4>
            <p>Your Smart Campus<br/>Assistant</p>

            <button
              className="ai-button"
              onClick={() => alert("Welcome to TalentOS AI!")}
            >
              Try Now →
            </button>

            <div className="robot">
              <svg viewBox="0 0 100 125" fill="none">
                <defs>
                  <linearGradient id="robotBody" x1="20" y1="50" x2="80" y2="120">
                    <stop stopColor="#FFFFFF"/>
                    <stop offset="1" stopColor="#9DBCF5"/>
                  </linearGradient>
                  <linearGradient id="robotFace" x1="20" y1="10" x2="80" y2="65">
                    <stop stopColor="#172B65"/>
                    <stop offset="1" stopColor="#020C2B"/>
                  </linearGradient>
                  <linearGradient id="robotBlue" x1="20" y1="0" x2="80" y2="100">
                    <stop stopColor="#8CEBFF"/>
                    <stop offset="1" stopColor="#267BFF"/>
                  </linearGradient>
                </defs>
                <path d="M17 39C3 37 3 59 17 63M83 39C97 37 97 59 83 63" stroke="#A9D8FF" strokeWidth="5"/>
                <rect x="13" y="14" width="74" height="58" rx="23" fill="url(#robotBody)" stroke="#B8D9FF" strokeWidth="2"/>
                <rect x="20" y="23" width="60" height="40" rx="17" fill="url(#robotFace)"/>
                <ellipse cx="38" cy="42" rx="5" ry="7" fill="#55DBFF"/>
                <ellipse cx="62" cy="42" rx="5" ry="7" fill="#55DBFF"/>
                <path d="M43 53Q50 58 57 53" stroke="#70E9FF" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="50" cy="8" r="4" fill="#D9F7FF"/>
                <path d="M50 12V17" stroke="#A6DFFF" strokeWidth="3"/>
                <path d="M29 70Q50 62 71 70L79 108Q50 124 21 108Z" fill="url(#robotBody)" stroke="#C2DCFF" strokeWidth="2"/>
                <path d="M36 79Q50 73 64 79L68 96Q50 105 32 96Z" fill="#E8F4FF"/>
                <circle cx="50" cy="88" r="8" fill="url(#robotBlue)"/>
                <circle cx="50" cy="88" r="3" fill="#DFFFFF"/>
                <path d="M23 78L10 96L17 105L32 94M77 78L90 96L83 105L68 94" fill="url(#robotBody)" stroke="#B9D8FF" strokeWidth="2"/>
                <path d="M35 109L31 120M65 109L69 120" stroke="#A9CFFF" strokeWidth="7" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          <div className="sidebar-footer">
            <span>© 2026 TalentOS. All rights reserved.</span>
            <span>v2.0.0</span>
          </div>

        </aside>

        <main className="main">

          <header className="topbar">

            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>

            <svg className="topbar-rainbow" viewBox="0 0 500 210" aria-hidden="true">
              <path d="M45 220 C105 35 235 -35 365 5"
                stroke="#2864ed" strokeWidth="54"/>
              <path d="M83 220 C143 65 252 0 374 35"
                stroke="#ffffff" strokeWidth="30"/>
              <path d="M112 220 C170 88 270 30 388 65"
                stroke="#ffc14b" strokeWidth="23"/>
            </svg>

            <div className="search-box">
              <SmallIcon type="search"/>
              <input placeholder="Search anything... (Ctrl + K)"/>
            </div>

            <div className="top-right">

              <div
                className="notification"
                onClick={() => setActive("Notifications")}
              >
                <SmallIcon type="bell"/>
                <small>3</small>
              </div>

              <div className="profile">
                <img
                  className="avatar"
                  src="https://i.pravatar.cc/100?img=47"
                  alt="Poornima"
                />

                <div>
                  <h4>Poornima</h4>
                  <p>Institute Admin</p>
                </div>

                <button
                  className="profile-arrow"
                  onClick={() => alert("Poornima - Institute Admin")}
                >
                  ⌄
                </button>
              </div>

            </div>
          </header>

          <section className="hero">
            <div className="hero-content">
              <p className="welcome">Welcome back, Poornima!</p>

              <h1>
                Manage Your Institute
                <br/>
                Smarter with <span className="talent-blue">Talent</span><span className="talent-yellow">OS</span>
              </h1>

              <p className="hero-description">
                Track progress, manage operations and empower your institution.
              </p>
            </div>
          </section>

          <section className="stats-grid">
            {stats.map(item => (
              <div className={`stat-card ${item.color}`} key={item.title}>

                <div className="stat-icon">
                  <SmallIcon type={item.icon}/>
                </div>

                <div className="stat-info">
                  <h4>{item.title}</h4>
                  <h2>{item.value}</h2>
                  <p>↑ {item.change}</p>
                </div>

                <svg className="mini-chart" viewBox="0 0 100 55">
                  <defs>
                    <linearGradient id={`fill-${item.color}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="currentColor" stopOpacity=".38"/>
                      <stop offset="55%" stopColor="currentColor" stopOpacity=".20"/>
                      <stop offset="100%" stopColor="currentColor" stopOpacity=".02"/>
                    </linearGradient>
                  </defs>

                  <polygon
                    points={`0,55 ${item.points} 100,55`}
                    fill={`url(#fill-${item.color})`}
                  />

                  <polyline
                    points={item.points}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <circle cx="100" cy="3" r="4" fill="currentColor"/>
                </svg>

              </div>
            ))}
          </section>

          <section className="dashboard-grid">

            <div className="panel">

              <div className="panel-header">
                <h3 className="panel-title">
                  <span><SmallIcon type="reports"/></span>
                  Academic Overview
                </h3>

                <div className="filters">
                  {["This Month", "Last 3 Months", "This Year"].map(item => (
                    <button
                      key={item}
                      className={period === item ? "selected" : ""}
                      onClick={() => {
                        setPeriod(item);
                        setHoverIndex(null);
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="chart-legend">
                <span>
                  <i className="legend-dot" style={{background:"#3268f5"}}/>
                  Students
                </span>
                <span>
                  <i className="legend-dot" style={{background:"#ffb32e"}}/>
                  Faculty
                </span>
              </div>

              <div className="chart">

                <svg
                  viewBox="0 0 700 180"
                  preserveAspectRatio="none"
                  onMouseMove={handleChartMove}
                  onMouseLeave={() => setHoverIndex(null)}
                  onTouchStart={handleChartTouch}
                  onTouchMove={handleChartTouch}
                >

                  {[25,60,95,130,160].map(y => (
                    <line
                      key={y}
                      x1="40"
                      y1={y}
                      x2="690"
                      y2={y}
                      className="grid-line"
                    />
                  ))}

                  {[40,170,300,430,560,690].map(x => (
                    <line
                      key={x}
                      x1={x}
                      y1="25"
                      x2={x}
                      y2="160"
                      className="grid-line"
                    />
                  ))}

                  <g className="chart-label">
                    <text x="4" y="29">1.2K</text>
                    <text x="10" y="64">900</text>
                    <text x="10" y="99">600</text>
                    <text x="10" y="134">300</text>
                    <text x="20" y="165">0</text>

                    {currentChart.labels.map((label, i) => (
                      <text
                        key={label}
                        x={40 + i * 130}
                        y="178"
                        textAnchor="middle"
                      >
                        {label}
                      </text>
                    ))}
                  </g>

                  <defs>
                    <linearGradient id="studentFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3268f5" stopOpacity=".32"/>
                      <stop offset="65%" stopColor="#3268f5" stopOpacity=".13"/>
                      <stop offset="100%" stopColor="#3268f5" stopOpacity="0"/>
                    </linearGradient>

                    <linearGradient id="facultyFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffb32e" stopOpacity=".32"/>
                      <stop offset="65%" stopColor="#ffb32e" stopOpacity=".13"/>
                      <stop offset="100%" stopColor="#ffb32e" stopOpacity="0"/>
                    </linearGradient>
                  </defs>

                  <polygon
                    points={`${currentChart.studentCounts.map((v,i) => `${40+i*130},${160-(v/1400)*130}`).join(" ")} 690,160 40,160`}
                    fill="url(#studentFill)"
                  />

                  <polygon
                    points={`${currentChart.facultyCounts.map((v,i) => `${40+i*130},${160-(v/140)*130}`).join(" ")} 690,160 40,160`}
                    fill="url(#facultyFill)"
                  />

                  <polyline
                    points={currentChart.studentCounts.map((v,i) => `${40+i*130},${160-(v/1400)*130}`).join(" ")}
                    fill="none"
                    stroke="#3268f5"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <polyline
                    points={currentChart.facultyCounts.map((v,i) => `${40+i*130},${160-(v/140)*130}`).join(" ")}
                    fill="none"
                    stroke="#ffb32e"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {chartPoints.map((point, i) => (
                    <g key={i}>
                      <circle
                        cx={point.x}
                        cy={point.studentY}
                        r={hoverIndex === i ? 6 : 3.8}
                        fill="#3268f5"
                        stroke="white"
                        strokeWidth={hoverIndex === i ? 2 : 0}
                      />
                      <circle
                        cx={point.x}
                        cy={point.facultyY}
                        r={hoverIndex === i ? 6 : 3.8}
                        fill="#ffb32e"
                        stroke="white"
                        strokeWidth={hoverIndex === i ? 2 : 0}
                      />
                    </g>
                  ))}

                  {hoverIndex !== null && (
                    <line
                      x1={chartPoints[hoverIndex].x}
                      y1="20"
                      x2={chartPoints[hoverIndex].x}
                      y2="160"
                      stroke="#a8b9dd"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  )}

                </svg>

                {hoverIndex !== null && (
                  <div
                    className="chart-tooltip"
                    style={{
                      left: `${tooltipPosition.x}px`,
                      top: `${tooltipPosition.y}px`
                    }}
                  >
                    <h4>{currentChart.pointLabels[hoverIndex]}</h4>

                    <div className="tooltip-row">
                      <span className="tooltip-label">
                        <span className="tooltip-dot" style={{background:"#3268f5"}}/>
                        Students
                      </span>
                      <span className="tooltip-value">
                        {currentChart.studentCounts[hoverIndex].toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="tooltip-row">
                      <span className="tooltip-label">
                        <span className="tooltip-dot" style={{background:"#ffb32e"}}/>
                        Faculty
                      </span>
                      <span className="tooltip-value">
                        {currentChart.facultyCounts[hoverIndex]}
                      </span>
                    </div>
                  </div>
                )}

              </div>
            </div>

            <div className="panel">

              <div className="panel-header">
                <h3 className="panel-title">
                  <span style={{color:"#f5a52d"}}>
                    <SmallIcon type="institute"/>
                  </span>
                  Recent Activities
                </h3>

                <button className="view-link" onClick={() => setActive("Reports")}>
                  View All →
                </button>
              </div>

              <div className="activity-list">
                {activities.map((item, index) => (
                  <div className="activity-item" key={index}>
                    <span className={`timeline-dot ${item.color}`}/>

                    <div className={`activity-icon ${item.color}`}>
                      <SmallIcon type={item.icon}/>
                    </div>

                    <div className="activity-text">
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>

                    <span className="activity-time">{item.time}</span>
                  </div>
                ))}
              </div>

            </div>

          </section>

          <section className="bottom-grid">

            <div className="panel">

              <div className="panel-header">
                <h3 className="panel-title">Institute Details</h3>
                <button className="view-link" onClick={() => setActive("Settings")}>
                  View Profile →
                </button>
              </div>

              <div className="institute-content">
                <img
                  className="institute-image"
                  src="https://images.unsplash.com/photo-1562774053-701939374585?w=500"
                  alt="College"
                />

                <div className="institute-info">
                  <h3>
                    PMC College
                    <span className="verified">Verified</span>
                  </h3>
                  <p>⌖ &nbsp; Hosur, Tamil Nadu</p>
                  <p>✉ &nbsp; pmc@college.ac.in</p>
                  <p>☎ &nbsp; +91 98765 43210</p>
                </div>
              </div>

              <div className="institute-footer">
                <div>
                  <small>Plan</small>
                  <strong>TalentOS Per Student Monthly</strong>
                </div>
                <div>
                  <small>Next Billing</small>
                  <strong>15 Nov 2026</strong>
                </div>
                <div>
                  <small>Students</small>
                  <strong>3</strong>
                </div>
              </div>

            </div>

            <div className="panel">

              <div className="panel-header">
                <h3 className="panel-title">
                  <span style={{color:"#ffb52e"}}>ϟ</span>
                  Quick Access
                </h3>
              </div>

              <div className="quick-grid">
                {quickActions.map(([icon, title, page]) => (
                  <button
                    className="quick-item"
                    key={title}
                    onClick={() => setActive(page)}
                  >
                    <span><SmallIcon type={icon}/></span>
                    <strong>{title}</strong>
                  </button>
                ))}
              </div>

            </div>

            <div className="panel">

              <div className="panel-header">
                <h3 className="panel-title">
                  <span><SmallIcon type="calendar"/></span>
                  Upcoming Events
                </h3>

                <button className="view-link" onClick={() => setActive("Examinations")}>
                  View Calendar →
                </button>
              </div>

              <div className="event-list">
                {events.map((event, index) => (
                  <div className="event-item" key={index}>
                    <div className="event-date">
                      <strong>{event.day}</strong>
                      <small>{event.month}</small>
                    </div>

                    <div className="event-info">
                      <h4>{event.title}</h4>
                      <p>{event.description}</p>
                    </div>

                    <div className="event-time">
                      <SmallIcon type="clock"/>
                      {event.time}
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </section>

        </main>
      </div>
    </>
  );
};

export default App;