import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Ex01 from "../pages/Ex01";
import Ex02 from "../pages/Ex02";
import Ex03 from "../pages/Ex03";
import Ex04 from "../pages/Ex04";
import Ex05 from "../pages/Ex05";
import Ex06 from "../pages/Ex06";
import Ex07 from "../pages/Ex07";
import Ex08 from "../pages/Ex08";
import Ex09 from "../pages/Ex09";
import Ex10 from "../pages/Ex10";
import Ex11 from "../pages/Ex11";
import Ex12 from "../pages/Ex12";
import Ex13 from "../pages/Ex13";
import Ex14 from "../pages/Ex14";
import Ex15 from "../pages/Ex15";
import Ex16 from "../pages/Ex16";

import { Layout } from "../components/Layout";

export const routesArray = [
  { path: "Ex01", component: Ex01 },
  { path: "Ex02", component: Ex02 },
  { path: "Ex03", component: Ex03 },
  { path: "Ex04", component: Ex04 },
  { path: "Ex05", component: Ex05 },
  { path: "Ex06", component: Ex06 },
  { path: "Ex07", component: Ex07 },
  { path: "Ex08", component: Ex08 },
  { path: "Ex09", component: Ex09 },
  { path: "Ex10", component: Ex10 },
  { path: "Ex11", component: Ex11 },
  { path: "Ex12", component: Ex12 },
  { path: "Ex13", component: Ex13 },
  { path: "Ex14", component: Ex14 },
  { path: "Ex15", component: Ex15 },
  { path: "Ex16", component: Ex16 },
];

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {routesArray.map(({ path, component }) => (
          <Route
            key={path}
            path={`/${path}`}
            element={<Layout main={component} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/Ex01" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
