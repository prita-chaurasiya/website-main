import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./../styles/dashboard.css";
import "./../styles/components.css";
import logo from "../assets/logo.png";
import { LuPencil } from "react-icons/lu";
import { CiDroplet } from "react-icons/ci";
import { SlPuzzle } from "react-icons/sl";
import { SlCursor } from "react-icons/sl";
import { CgNotes } from "react-icons/cg";
import { CiStar } from "react-icons/ci";
import { GoBell } from "react-icons/go";
import { VscCalendar } from "react-icons/vsc";
import { TbChartPie2 } from "react-icons/tb";
import { BiSpreadsheet } from "react-icons/bi";
import { HiOutlineMap } from "react-icons/hi";
import { BiLayer } from "react-icons/bi";
import { TbFileDescription } from "react-icons/tb";
import {
  FaTachometerAlt,
  FaBars,
  FaAngleDown,
  FaAngleUp,
  FaChevronLeft,
  FaTimes,
  FaUsers,
  FaShoppingCart,
  FaRegClock,
  FaRegFlag
} from "react-icons/fa";
import { IoMdTrendingDown, IoMdTrendingUp } from "react-icons/io";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openBase, setOpenBase] = useState(false);
  const [openButtons, setOpenButtons] = useState(false);
  const [openForms, setOpenForms] = useState(false);
  const [openIcons, setOpenIcons] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);
  const [openPages, setOpenPages] = useState(false);
  const [openApps, setOpenApps] = useState(false);
  const [openInvoicing, setOpenInvoicing] = useState(false);
  const [openEmail, setOpenEmail] = useState(false);

  const handleSidebarToggle = () => {
    if (sidebarOpen) {
      setOpenBase(false);
      setOpenButtons(false);
      setOpenForms(false);
      setOpenIcons(false);
      setOpenNotifications(false);
      setOpenPages(false);
      setOpenApps(false);
      setOpenInvoicing(false);
      setOpenEmail(false);
    }
    setSidebarOpen(!sidebarOpen);
  };

  // User data exactly as in screenshot
  const users = [
    { name: "Yiorgos Avraamu", type: "New", registered: "Jan 10, 2023", lastLogin: "10 seconds ago", country: "50%", countryPeriod: "Jun 11, 2023 - Jul 10, 2023", flag: "🇬🇷" },
    { name: "Avram Tarasios", type: "Recurring", registered: "Jan 10, 2023", lastLogin: "5 minutes ago", country: "50%", countryPeriod: "Jun 11, 2023 - Jul 10, 2022", flag: "🇹🇷" },
    { name: "Quintin Ed", type: "New", registered: "Jan 10, 2023", lastLogin: "1 hour ago", country: "50%", countryPeriod: "Jun 11, 2023 - Jul 10, 2023", flag: "🇺🇸" },
    { name: "Enéas Kwadwo", type: "New", registered: "Jan 10, 2023", lastLogin: "1 week ago", country: "50%", countryPeriod: "Jun 11, 2023 - Jul 10, 2023", flag: "🇧🇷" },
    { name: "Agapetus Tadeáš", type: "New", registered: "Jan 10, 2023", lastLogin: "3 months ago", country: "50%", countryPeriod: "Jun 11, 2023 - Jul 10, 2023", flag: "🇨🇿" },
    { name: "Friderik Dávid", type: "New", registered: "Jan 10, 2023", lastLogin: "1 year ago", country: "50%", countryPeriod: "Jun 11, 2023 - Jul 10, 2023", flag: "🇸🇰" },
  ];

  // Traffic data for graph - matching screenshot style
  const trafficData = [32, 45, 38, 55, 68, 82, 78, 85, 72, 58, 48, 42];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="flex min-h-screen bg-[#f0f2f8] font-sans relative">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={handleSidebarToggle}
        />
      )}

      {/* SIDEBAR - Fixed icons when collapsed */}
      <div
        className={`fixed lg:relative flex flex-col bg-[#1f1f2e] text-white h-full z-30 transition-all duration-300 ease-in-out ${
          sidebarOpen ? "w-72 left-0" : "w-20 left-0"
        }`}
      >
        {/* Logo Section */}
        <div className={`flex items-center ${sidebarOpen ? "justify-between px-5" : "justify-center px-3"} py-4 border-b border-white/15 min-h-[70px]`}>
          {sidebarOpen && (
            <img src={logo} className="w-32" alt="logo" />
          )}
          <button
            onClick={handleSidebarToggle}
            className="p-2 rounded-md hover:bg-[#2b2b3a] transition-colors"
          >
            <FaTimes className="w-4 h-4 text-[#9aa0b8]" />
          </button>
        </div>

        {/* Scrollable Menu - Icons always visible */}
        <div className="flex-1 overflow-y-auto py-4">
          <ul className="list-none p-0 m-0">
            {/* Dashboard Link - Icon always visible */}
            <li className="mb-1">
              <Link
                to="/dashboard"
                className={`flex items-center gap-3 px-5 py-3 mx-2 rounded-md hover:bg-[#2b2b3a] hover:text-white transition-all ${!sidebarOpen ? "justify-center" : ""}`}
              >
                <FaTachometerAlt className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px] font-medium">Dashboard</span>}
              </Link>
            </li>

            {/* THEME Section */}
            {sidebarOpen && (
              <>
                <p className="text-[11px] font-bold text-[#FFFFFF61] mt-4 mx-5 mb-2 uppercase tracking-wider">
                  THEME
                </p>
              </>
            )}
            
            {/* Colors - Icon always visible */}
            <li className="mb-1">
              <Link
                to="/theme/colors"
                className={`flex items-center gap-3 px-5 py-2 mx-2 rounded-md hover:bg-[#2b2b3a] transition-all ${!sidebarOpen ? "justify-center" : ""}`}
              >
                <CiDroplet className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[14px]">Colors</span>}
              </Link>
            </li>
            
            {/* Typography - Icon always visible */}
            <li className="mb-1">
              <Link
                to="/theme/typography"
                className={`flex items-center gap-3 px-5 py-2 mx-2 rounded-md hover:bg-[#2b2b3a] transition-all ${!sidebarOpen ? "justify-center" : ""}`}
              >
                <LuPencil className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[14px]">Typography</span>}
              </Link>
            </li>

            {/* COMPONENTS Section */}
            {sidebarOpen && (
              <p className="text-[11px] font-bold text-[#FFFFFF61] mt-4 mx-5 mb-2 uppercase tracking-wider">
                COMPONENTS
              </p>
            )}

            {/* BASE DROPDOWN */}
            <li
              className={`group cursor-pointer flex items-center justify-between mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] transition ${!sidebarOpen ? "justify-center" : ""}`}
              onClick={() => sidebarOpen && setOpenBase(!openBase)}
            >
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <SlPuzzle className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px] font-medium">Base</span>}
              </div>
              {sidebarOpen && (openBase ? <FaAngleUp className="text-[#9aa0b8]" /> : <FaAngleDown className="text-[#9aa0b8]" />)}
            </li>

            {openBase && sidebarOpen && (
              <ul className="ml-8 mb-2 space-y-1">
                {["Accordion", "Breadcrumb", "Calendar", "Cards", "Carousel", "Collapse", "List Group", "Navs & Tabs", "Pagination", "Placeholders", "Popovers", "Progress", "Spinners", "Tables", "Tooltips"].map((item) => (
                  <li key={item} className="flex items-center gap-3 px-5 py-1.5 rounded-md hover:bg-[#2b2b3a]">
                    <span className="text-[#9aa0b8] text-[8px]">●</span>
                    <Link to={`/components/${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="text-[13px] text-[#9aa0b8] hover:text-white">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {/* BUTTONS DROPDOWN */}
            <li
              className={`group cursor-pointer flex items-center justify-between mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] transition ${!sidebarOpen ? "justify-center" : ""}`}
              onClick={() => sidebarOpen && setOpenButtons(!openButtons)}
            >
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <SlCursor className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px] font-medium">Buttons</span>}
              </div>
              {sidebarOpen && (openButtons ? <FaAngleUp className="text-[#9aa0b8]" /> : <FaAngleDown className="text-[#9aa0b8]" />)}
            </li>

            {openButtons && sidebarOpen && (
              <ul className="ml-8 mb-2 space-y-1">
                {["Buttons", "Buttons Groups", "Loading Buttons", "Dropdowns"].map((item) => (
                  <li key={item} className="flex items-center justify-between px-5 py-1.5 rounded-md hover:bg-[#2b2b3a]">
                    <div className="flex items-center gap-3">
                      <span className="text-[#9aa0b8] text-[8px]">●</span>
                      <Link to={`/buttons/${item.toLowerCase().replace(/ /g, '-')}`} className="text-[13px] text-[#9aa0b8] hover:text-white">
                        {item}
                      </Link>
                    </div>
                    {item.includes("Loading") && <span className="bg-[#ff1e7a] px-1.5 py-0.5 rounded text-[10px] font-semibold">PRO</span>}
                  </li>
                ))}
              </ul>
            )}

            {/* FORMS DROPDOWN */}
            <li
              className={`group cursor-pointer flex items-center justify-between mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] transition ${!sidebarOpen ? "justify-center" : ""}`}
              onClick={() => sidebarOpen && setOpenForms(!openForms)}
            >
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <CgNotes className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px] font-medium">Forms</span>}
              </div>
              {sidebarOpen && (openForms ? <FaAngleUp className="text-[#9aa0b8]" /> : <FaAngleDown className="text-[#9aa0b8]" />)}
            </li>

            {openForms && sidebarOpen && (
              <ul className="ml-8 mb-2 space-y-1">
                {["Auto Complete", "Checks & Radios", "Date Picker", "Date Range Picker", "Floating labels", "Form Controls", "Input group", "Multi Select", "Password Input", "Range", "Range Slider", "Rating", "Select", "Stepper", "Layout", "Validations"].map((item) => (
                  <li key={item} className="flex items-center justify-between px-5 py-1.5 rounded-md hover:bg-[#2b2b3a]">
                    <div className="flex items-center gap-3">
                      <span className="text-[#9aa0b8] text-[8px]">●</span>
                      <Link to={`/forms/${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="text-[13px] text-[#9aa0b8] hover:text-white">
                        {item}
                      </Link>
                    </div>
                    {(item.includes("Auto") || item.includes("Date") || item.includes("Multi") || item.includes("Password") || item.includes("Range Slider") || item.includes("Stepper")) && 
                      <span className="bg-[#ff1e7a] px-1.5 py-0.5 rounded text-[10px] font-semibold">PRO</span>
                    }
                  </li>
                ))}
              </ul>
            )}

            {/* ICONS DROPDOWN */}
            <li
              className={`group cursor-pointer flex items-center justify-between mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] transition ${!sidebarOpen ? "justify-center" : ""}`}
              onClick={() => sidebarOpen && setOpenIcons(!openIcons)}
            >
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <CiStar className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px] font-medium">Icons</span>}
              </div>
              {sidebarOpen && (openIcons ? <FaAngleUp className="text-[#9aa0b8]" /> : <FaAngleDown className="text-[#9aa0b8]" />)}
            </li>

            {openIcons && sidebarOpen && (
              <ul className="ml-8 mb-2 space-y-1">
                {["CoreUI Icons", "CoreUI Icons-Brand", "CoreUI Icons-Flag"].map((item) => (
                  <li key={item} className="flex items-center justify-between px-5 py-1.5 rounded-md hover:bg-[#2b2b3a]">
                    <div className="flex items-center gap-3">
                      <span className="text-[#9aa0b8] text-[8px]">●</span>
                      <Link to={`/icons/${item.toLowerCase().replace(/ /g, '-')}`} className="text-[13px] text-[#9aa0b8] hover:text-white">
                        {item}
                      </Link>
                    </div>
                    {item === "CoreUI Icons" && <span className="bg-[#51CC8A] px-1.5 py-0.5 rounded text-[10px] font-semibold">Free</span>}
                  </li>
                ))}
              </ul>
            )}

            {/* NOTIFICATIONS DROPDOWN */}
            <li
              className={`group cursor-pointer flex items-center justify-between mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] transition ${!sidebarOpen ? "justify-center" : ""}`}
              onClick={() => sidebarOpen && setOpenNotifications(!openNotifications)}
            >
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <GoBell className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px] font-medium">Notifications</span>}
              </div>
              {sidebarOpen && (openNotifications ? <FaAngleUp className="text-[#9aa0b8]" /> : <FaAngleDown className="text-[#9aa0b8]" />)}
            </li>

            {openNotifications && sidebarOpen && (
              <ul className="ml-8 mb-2 space-y-1">
                {["Alert", "Badges", "Models", "Toasts"].map((item) => (
                  <li key={item} className="flex items-center gap-3 px-5 py-1.5 rounded-md hover:bg-[#2b2b3a]">
                    <span className="text-[#9aa0b8] text-[8px]">●</span>
                    <Link to={`/notifications/${item.toLowerCase()}`} className="text-[13px] text-[#9aa0b8] hover:text-white">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {/* Widgets */}
            <li className={`group flex items-center ${!sidebarOpen ? "justify-center" : "justify-between"} mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] cursor-pointer`}>
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <BiSpreadsheet className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px]">Widgets</span>}
              </div>
              {sidebarOpen && (
                <span className="bg-gradient-to-r from-[#747Af2] to-[#9a9cb5] text-white text-[10px] px-1.5 py-0.5 rounded">New</span>
              )}
            </li>

            {/* PLUGINS Section */}
            {sidebarOpen && (
              <p className="text-[11px] font-bold text-[#FFFFFF61] mt-4 mx-5 mb-2 uppercase">PLUGINS</p>
            )}
            
            {/* Calendar */}
            <li className={`group flex items-center ${!sidebarOpen ? "justify-center" : "justify-between"} mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] cursor-pointer`}>
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <VscCalendar className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px]">Calendar</span>}
              </div>
              {sidebarOpen && (
                <span className="bg-gradient-to-r from-[#ff1e7a] to-[#ff5ca0] text-white text-[10px] px-1.5 py-0.5 rounded">New</span>
              )}
            </li>
            
            {/* Charts */}
            <li className={`group flex items-center mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] cursor-pointer ${!sidebarOpen ? "justify-center" : ""}`}>
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <TbChartPie2 className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px]">Charts</span>}
              </div>
            </li>
            
            {/* Data Tables */}
            <li className={`group flex items-center ${!sidebarOpen ? "justify-center" : "justify-between"} mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] cursor-pointer`}>
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <BiSpreadsheet className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px]">Data Tables</span>}
              </div>
              {sidebarOpen && (
                <span className="bg-gradient-to-r from-[#747Af2] to-[#9a9cb5] text-white text-[10px] px-1.5 py-0.5 rounded">New</span>
              )}
            </li>
            
            {/* Google Maps */}
            <li className={`group flex items-center ${!sidebarOpen ? "justify-center" : "justify-between"} mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] cursor-pointer`}>
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <HiOutlineMap className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px]">Google Maps</span>}
              </div>
              {sidebarOpen && (
                <span className="bg-gradient-to-r from-[#ff1e7a] to-[#ff5ca0] text-white text-[10px] px-1.5 py-0.5 rounded">New</span>
              )}
            </li>

            {/* PAGES DROPDOWN */}
            <li
              className={`group cursor-pointer flex items-center justify-between mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] transition ${!sidebarOpen ? "justify-center" : ""}`}
              onClick={() => sidebarOpen && setOpenPages(!openPages)}
            >
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <CiStar className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px] font-medium">Pages</span>}
              </div>
              {sidebarOpen && (openPages ? <FaAngleUp className="text-[#9aa0b8]" /> : <FaAngleDown className="text-[#9aa0b8]" />)}
            </li>

            {openPages && sidebarOpen && (
              <ul className="ml-8 mb-2 space-y-1">
                {["Login", "Register", "Error 404", "Error 500"].map((item) => (
                  <li key={item} className="flex items-center gap-3 px-5 py-1.5 rounded-md hover:bg-[#2b2b3a]">
                    <span className="text-[#9aa0b8] text-[8px]">●</span>
                    <Link to={`/pages/${item.toLowerCase().replace(/ /g, '-')}`} className="text-[13px] text-[#9aa0b8] hover:text-white">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {/* APPS DROPDOWN */}
            <li
              className={`group cursor-pointer flex items-center justify-between mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] transition ${!sidebarOpen ? "justify-center" : ""}`}
              onClick={() => sidebarOpen && setOpenApps(!openApps)}
            >
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <BiLayer className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px] font-medium">Apps</span>}
              </div>
              {sidebarOpen && (openApps ? <FaAngleUp className="text-[#9aa0b8]" /> : <FaAngleDown className="text-[#9aa0b8]" />)}
            </li>

            {openApps && sidebarOpen && (
              <ul className="ml-8 mb-2 space-y-1">
                <li
                  className="flex items-center justify-between px-5 py-1.5 cursor-pointer hover:bg-[#2b2b3a] rounded-md"
                  onClick={(e) => { e.stopPropagation(); setOpenInvoicing(!openInvoicing); }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[8px]">●</span>
                    <span className="text-[13px] text-[#9aa0b8]">Invoicing</span>
                  </div>
                  {openInvoicing ? <FaAngleUp className="text-[#9aa0b8]" /> : <FaAngleDown className="text-[#9aa0b8]" />}
                </li>
                {openInvoicing && (
                  <ul className="ml-6 space-y-1">
                    <li className="flex items-center justify-between px-5 py-1.5 rounded-md hover:bg-[#2b2b3a]">
                      <div className="flex items-center gap-3">
                        <span className="text-[#9aa0b8] text-[8px]">●</span>
                        <Link to="/apps/invoicing" className="text-[12px] text-[#9aa0b8] hover:text-white">Invoicing</Link>
                      </div>
                      <span className="bg-[#ff1e7a] px-1.5 py-0.5 rounded text-[10px]">PRO</span>
                    </li>
                    <li
                      className="flex items-center justify-between px-5 py-1.5 cursor-pointer hover:bg-[#2b2b3a] rounded-md"
                      onClick={(e) => { e.stopPropagation(); setOpenEmail(!openEmail); }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[#9aa0b8] text-[8px]">●</span>
                        <span className="text-[12px] text-[#9aa0b8]">Email</span>
                      </div>
                      {openEmail ? <FaAngleUp className="text-[#9aa0b8]" /> : <FaAngleDown className="text-[#9aa0b8]" />}
                    </li>
                    {openEmail && (
                      <ul className="ml-6 space-y-1">
                        {["Inbox", "Message", "Compass"].map((sub) => (
                          <li key={sub} className="flex items-center justify-between px-5 py-1.5 rounded-md hover:bg-[#2b2b3a]">
                            <div className="flex items-center gap-3">
                              <span className="text-[#9aa0b8] text-[8px]">●</span>
                              <Link to={`/apps/email/${sub.toLowerCase()}`} className="text-[11px] text-[#9aa0b8] hover:text-white">{sub}</Link>
                            </div>
                            <span className="bg-[#ff1e7a] px-1.5 py-0.5 rounded text-[9px]">PRO</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </ul>
                )}
              </ul>
            )}

            {/* Docs */}
            <li className={`group flex items-center mx-2 px-5 py-3 rounded-md hover:bg-[#2b2b3a] cursor-pointer ${!sidebarOpen ? "justify-center" : ""}`}>
              <div className={`flex items-center gap-3 ${!sidebarOpen ? "justify-center" : ""}`}>
                <TbFileDescription className="w-5 h-5 text-[#9aa0b8] shrink-0" />
                {sidebarOpen && <span className="text-[15px]">Docs</span>}
              </div>
            </li>
          </ul>
        </div>

        {/* System Utilization Widget - Only when sidebar open */}
        {sidebarOpen && (
          <div className="p-4 border-t border-white/15 mt-auto">
            <p className="text-[11px] font-bold text-[#FFFFFF61] mb-2 uppercase tracking-wider">SYSTEM UTILIZATION</p>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-[11px] text-[#9aa0b8] mb-1">
                  <span>CPU USAGE</span>
                </div>
                <div className="h-1.5 bg-[#2b2b3a] rounded-full overflow-hidden">
                  <div className="h-full w-1/4 bg-gradient-to-r from-[#ff1e7a] to-[#ff5ca0] rounded-full"></div>
                </div>
                <p className="text-[10px] text-[#848c9d] mt-1">358 processes. 1/4 cores</p>
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-[#9aa0b8] mb-1">
                  <span>MEMORY USAGE</span>
                </div>
                <div className="h-1.5 bg-[#2b2b3a] rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-[#1e90ff] to-[#00d4ff] rounded-full"></div>
                </div>
                <p className="text-[10px] text-[#848c9d] mt-1">11444MB/16384MB</p>
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-[#9aa0b8] mb-1">
                  <span>SSD USAGE</span>
                </div>
                <div className="h-1.5 bg-[#2b2b3a] rounded-full overflow-hidden">
                  <div className="h-full w-full bg-gradient-to-r from-[#32cd32] to-[#7fff00] rounded-full"></div>
                </div>
                <p className="text-[10px] text-[#848c9d] mt-1">243GB/256GB</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP NAV */}
        <div className="h-16 bg-white flex items-center justify-between px-4 md:px-6 shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={handleSidebarToggle}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              {sidebarOpen ? (
                <FaChevronLeft className="text-xl text-gray-600" />
              ) : (
                <FaBars className="text-xl text-gray-600" />
              )}
            </button>
            <div className="hidden lg:block">
              <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
              <p className="text-xs text-gray-500">Home / Dashboard</p>
            </div>
            <div className="lg:hidden">
              <h1 className="text-lg font-semibold text-gray-800">Dashboard</h1>
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <div className="relative">
              <GoBell className="text-xl md:text-2xl text-gray-500 cursor-pointer hover:text-gray-700" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">3</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                JD
              </div>
              <span className="hidden md:inline text-sm font-medium text-gray-700">John Doe</span>
            </div>
          </div>
        </div>

        {/* DASHBOARD CONTENT - EXACT MATCH TO SCREENSHOTS */}
        <div className="flex-1 p-4 md:p-6 overflow-auto bg-[#f0f2f8]">
          {/* Welcome Section */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Welcome back!</h2>
            <p className="text-gray-600">Here's what's happening with your project today.</p>
          </div>

          {/* Stats Row - Sale, Customers, Orders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {/* Sale Card */}
            <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-sm font-medium">Sale</p>
                  <p className="text-xs text-gray-400 mt-0.5">January - June 2023</p>
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mt-1">$613.200</h3>
                </div>
                <div className="h-12 w-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <TbChartPie2 className="text-blue-500 text-2xl" />
                </div>
              </div>
              {/* Mini graph preview */}
              <div className="mt-4 flex items-end gap-1 h-12">
                {[25, 40, 35, 55, 70, 85].map((h, i) => (
                  <div key={i} className="flex-1 bg-blue-100 rounded-t" style={{ height: `${h * 0.5}px` }}></div>
                ))}
              </div>
            </div>

            {/* Customers Card */}
            <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-sm font-medium">Customers</p>
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mt-1">44.725</h3>
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <IoMdTrendingDown /> -12.4% ↓
                  </p>
                </div>
                <div className="h-12 w-12 bg-red-50 rounded-xl flex items-center justify-center">
                  <FaUsers className="text-red-500 text-2xl" />
                </div>
              </div>
            </div>

            {/* Orders Card */}
            <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-sm font-medium">Orders</p>
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mt-1">385</h3>
                  <p className="text-green-500 text-sm mt-1 flex items-center gap-1">
                    <IoMdTrendingUp /> 17.2% ↑
                  </p>
                </div>
                <div className="h-12 w-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <FaShoppingCart className="text-green-500 text-2xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Traffic Graph - Exactly as in screenshot */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Traffic</h3>
              <p className="text-xs text-gray-400 mt-1 sm:mt-0">January 1, 2022 - December 31, 2022</p>
            </div>
            <div className="relative h-72 w-full">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-400 py-2">
                <span>100</span>
                <span>75</span>
                <span>50</span>
                <span>25</span>
                <span>0</span>
              </div>
              {/* Grid lines */}
              <div className="absolute left-8 right-0 top-0 bottom-0 flex flex-col justify-between pointer-events-none">
                <div className="border-t border-gray-100 w-full"></div>
                <div className="border-t border-gray-100 w-full"></div>
                <div className="border-t border-gray-100 w-full"></div>
                <div className="border-t border-gray-100 w-full"></div>
                <div className="border-t border-gray-100 w-full"></div>
              </div>
              {/* Graph bars */}
              <div className="ml-8 h-full flex items-end gap-1 sm:gap-2">
                {trafficData.map((value, idx) => (
                  <div key={months[idx]} className="flex-1 flex flex-col items-center group">
                    <div className="relative w-full flex justify-center">
                      <div 
                        className="w-full max-w-[40px] bg-gradient-to-t from-blue-400 to-blue-500 rounded-t-lg transition-all duration-200 group-hover:from-blue-500 group-hover:to-blue-600 cursor-pointer"
                        style={{ height: `${(value / 100) * 200}px`, minHeight: '4px' }}
                      >
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          {value}%
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] sm:text-xs text-gray-500 mt-2">{months[idx]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Users and Country Sections - Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Users List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <h3 className="text-lg font-semibold text-gray-800">Users</h3>
                  <p className="text-sm text-gray-500">1.232.150 registered users</p>
                </div>
              </div>
              <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
                {users.map((user, idx) => (
                  <div key={idx} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="h-10 w-10 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center text-gray-700 font-semibold text-sm shrink-0">
                          {user.name.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-gray-800 truncate">{user.name}</p>
                          <p className="text-xs text-gray-500">
                            <span className={user.type === 'New' ? 'text-green-600 font-medium' : 'text-blue-600 font-medium'}>{user.type}</span>
                            <span className="mx-1">|</span>
                            <span>Registered: {user.registered}</span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-2 shrink-0">
                        <FaRegFlag className="text-gray-400 text-sm" />
                        <FaRegClock className="text-gray-400 text-sm" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Country Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800">Country</h3>
              </div>
              <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
                {users.map((user, idx) => (
                  <div key={idx} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-700">{user.country}</span>
                        </div>
                        <p className="text-xs text-gray-400 truncate">{user.countryPeriod}</p>
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                          <FaRegClock className="text-gray-400 text-[10px]" />
                          Last login: {user.lastLogin}
                        </p>
                      </div>
                      <div className="w-20 shrink-0">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: '50%' }}></div>
                        </div>
                        <p className="text-right text-xs text-gray-500 mt-1">50%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}