import { Navigate, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "@/lib/useScrollTop";
import Landing from "@/pages/Landing";
import Analysis from "@/pages/Analysis";
import Result from "@/pages/Result";
import Offer from "@/pages/Offer";
import Checkout from "@/pages/Checkout";
import Upgrade from "@/pages/Upgrade";
import Welcome from "@/pages/Welcome";
import AppHome from "@/pages/AppHome";
import Demo from "@/pages/Demo";
import Login from "@/pages/Login";

/**
 * Funnel:  /  →  /analysis (skin analysis)  →  /result  →  /offer  →  /checkout  →  /upgrade  →  /welcome  →  /app
 */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/quiz" element={<Navigate to="/analysis" replace />} />
        <Route path="/result" element={<Result />} />
        <Route path="/plan" element={<Navigate to="/result" replace />} />
        <Route path="/offer" element={<Offer />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/upgrade" element={<Upgrade />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/app" element={<AppHome />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
