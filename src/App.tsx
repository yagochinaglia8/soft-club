import { Navigate, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "@/lib/useScrollTop";
import Landing from "@/pages/Landing";
import Quiz from "@/pages/Quiz";
import Plan from "@/pages/Plan";
import Offer from "@/pages/Offer";
import Checkout from "@/pages/Checkout";
import Upgrade from "@/pages/Upgrade";
import Welcome from "@/pages/Welcome";
import AppHome from "@/pages/AppHome";

/**
 * Funnel:  /  →  /quiz  →  /plan  →  /offer  →  /checkout  →  /upgrade  →  /welcome  →  /app
 */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/offer" element={<Offer />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/upgrade" element={<Upgrade />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/app" element={<AppHome />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
