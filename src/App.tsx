import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AIScreening from "./pages/AIScreening";
import CaseManagement from "./pages/CaseManagement";
import IoTDevices from "./pages/IoTDevices";
import Chatbot from "./pages/Chatbot";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex min-h-screen w-full bg-background">
          <Sidebar />
          <main className="ml-64 flex-1 p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/ai-screening" element={<AIScreening />} />
              <Route path="/cases" element={<CaseManagement />} />
              <Route path="/iot-devices" element={<IoTDevices />} />
              <Route path="/chatbot" element={<Chatbot />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
