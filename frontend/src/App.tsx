import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Auth from "./pages/Auth";
import SignIn from "./pages/auth/SignIn";
import SignUp from "./pages/auth/SignUp";
import Home from "./pages/Dashboard/Home";
import DoctorDetail from "./pages/DoctorDetail";
import Pharmacy from "./pages/Pharmacy";
import Profile from "./pages/Profile";
import SymptomChecker from "./pages/SymptomChecker";
import ReportAnalyzer from "./pages/ReportAnalyzer";
import MedicationAssistant from "./pages/MedicationAssistant";
import HealthRecords from "./pages/HealthRecords";
import NotFound from "./pages/NotFound";
import PatientOnboarding from "./pages/Onboarding/PatientOnboarding";
import DoctorOnboarding from "./pages/Onboarding/DoctorOnboarding";
import DoctorDashboard from "./pages/Dashboard/DoctorDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/auth" element={<Auth />} />

          {/* ✅ Role-based authentication routes */}
          <Route path="/signin/:role" element={<SignIn />} />
          <Route path="/signup/:role" element={<SignUp />} />

          {/* (Optional) keep generic routes for backward compatibility */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Main app routes */}
          <Route path="/home" element={<Home />} />
          <Route path="/doctor/:id" element={<DoctorDetail />} />
          <Route path="/explore" element={<Pharmacy />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/bookings" element={<Home />} />
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="/report-analyzer" element={<ReportAnalyzer />} />
          <Route
            path="/medication-assistant"
            element={<MedicationAssistant />}
          />
          <Route path="/health-records" element={<HealthRecords />} />

          {/* ✅ Future dashboards for roles */}
          <Route path="/doctor/dashboard" element={<h1>Doctor Dashboard</h1>} />
          <Route
            path="/patient/dashboard"
            element={<h1>Patient Dashboard</h1>}
          />

          <Route path="/signin/:role" element={<SignIn />} />
          <Route path="/signup/:role" element={<SignUp />} />

          {/* Onboarding routes */}
          <Route path="/onboarding/patient" element={<PatientOnboarding />} />
          <Route path="/onboarding/doctor" element={<DoctorOnboarding />} />

          {/* Post-login routes */}
          <Route path="/patient/home" element={<Home />} />
          <Route path="/doctor/dashboard" element={<DoctorDashboard />} />

          {/* Catch-all 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
