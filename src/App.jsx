import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";

// Base Components
import Accordion from "./components/Base/Accordion";
import Breadcrumb from "./components/Base/Breadcrumb";
import Calendar from "./components/Base/Calendar";
import Cards from "./components/Base/Cards";
import Carousel from "./components/Base/Carousel";
import Collapse from "./components/Base/Collapse";
import ListGroup from "./components/Base/ListGroup.jsx";
import NavTabs from "./components/Base/NavTabs";
import Pagination from "./components/Base/Pagination";
import Placeholders from "./components/Base/Placeholders";
import Popovers from "./components/Base/Popovers";
import Progress from "./components/Base/Progress";
import Spinners from "./components/Base/Spinners";
import Tables from "./components/Base/Tables";
import Tooltips from "./components/Base/Tooltips";

// Buttons
import Buttons from "./components/Buttons/Buttons";
import ButtonGroup from "./components/Buttons/ButtonGroup";
import Dropdowns from "./components/Buttons/DropdownButtons";
import LoadingButtons from "./components/Buttons/LoadingButtons";

// Forms
import Autocomplete from "./components/Forms/Autocomplete";
import ChecksRadios from "./components/Forms/ChecksRadios";
import DatePicker from "./components/Forms/DatePicker";
import Range from "./components/Forms/Range";
import FloatingLabels from "./components/Forms/FloatingLabels";
import FormControl from "./components/Forms/FormControl";
import InputGroup from "./components/Forms/InputGroup";
import Select from "./components/Forms/Select";
import Rating from "./components/Forms/Rating";
import TimePicker from "./components/Forms/TimePicker";
import Layout from "./components/Forms/Layout";
// import Validation from "./components/Forms/Validation"; // REMOVED TEMPORARILY

// Icons
import CoreUIIcons from "./components/Icons/CoreUIIcons";
import CoreUIBrand from "./components/Icons/CoreUIBrand";
import CoreUIFlags from "./components/Icons/CoreUIFlags";

// Notifications
import Alert from "./components/Notifications/Alert";
import Badge from "./components/Notifications/Badge";
import Modals from "./components/Notifications/Modals";
import Toasts from "./components/Notifications/Toasts";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Pages */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

<Route path="/dashboard" element={<Dashboard />} />

        {/* Base Components */}
        <Route path="/components/accordion" element={<Accordion />} />
        <Route path="/components/breadcrumb" element={<Breadcrumb />} />
        <Route path="/components/calendar" element={<Calendar />} />
        <Route path="/components/cards" element={<Cards />} />
        <Route path="/components/carousel" element={<Carousel />} />
        <Route path="/components/collapse" element={<Collapse />} />
        <Route path="/components/list-group" element={<ListGroup />} />
        <Route path="/components/nav-tabs" element={<NavTabs />} />
        <Route path="/components/pagination" element={<Pagination />} />
        <Route path="/components/placeholders" element={<Placeholders />} />
        <Route path="/components/popovers" element={<Popovers />} />
        <Route path="/components/progress" element={<Progress />} />
        <Route path="/components/spinners" element={<Spinners />} />
        <Route path="/components/tables" element={<Tables />} />
        <Route path="/components/tooltips" element={<Tooltips />} />

        {/* Buttons */}
        <Route path="/buttons" element={<Buttons />} />
        <Route path="/button-group" element={<ButtonGroup />} />
        <Route path="/dropdown-buttons" element={<Dropdowns />} />
        <Route path="/loading-buttons" element={<LoadingButtons />} />

        {/* Forms */}
        <Route path="/forms/autocomplete" element={<Autocomplete />} />
        <Route path="/forms/checks-radios" element={<ChecksRadios />} />
        <Route path="/forms/date-picker" element={<DatePicker />} />
        <Route path="/forms/range" element={<Range />} />
        <Route path="/forms/floating-labels" element={<FloatingLabels />} />
        <Route path="/forms/form-control" element={<FormControl />} />
        <Route path="/forms/input-group" element={<InputGroup />} />
        <Route path="/forms/select" element={<Select />} />
        <Route path="/forms/rating" element={<Rating />} />
        <Route path="/forms/time-picker" element={<TimePicker />} />
        <Route path="/forms/layout" element={<Layout />} />
        {/* <Route path="/forms/validation" element={<Validation />} /> REMOVED */}

        {/* Icons */}
        <Route path="/icons/coreui-icons" element={<CoreUIIcons />} />
        <Route path="/icons/coreui-brand" element={<CoreUIBrand />} />
        <Route path="/icons/coreui-flag" element={<CoreUIFlags />} />

        {/* Notifications */}
        <Route path="/notifications/alert" element={<Alert />} />
        <Route path="/notifications/badge" element={<Badge />} />
        <Route path="/notifications/modals" element={<Modals />} />
        <Route path="/notifications/toasts" element={<Toasts />} />
      </Routes>
    </Router>
  );
}

export default App;