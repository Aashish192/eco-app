import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Index from "./pages/Index";
import Dashboard from "./pages/dashboard/Dashboard";
import GreenZones from "./pages/greenzone/GreenZones";
import Shop from "./pages/shop/Shop";
import News from "./pages/news/News";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import NotFound from "./pages/NotFound";
import AdminLogin from './pages/auth/AdminLogin';
import AdminLayout from './pages/dashboard/AdminLayout';
import Statistics from './pages/admin/Statistics';
import Leaderboard from './pages/admin/Leaderboard';
import ShopManagement from './pages/admin/ShopManagement';
import NewsManagement from './pages/admin/NewsManagement';
import NewsDetail from './pages/news/NewsDetail';
import Footer from './components/Footer';
import QuizPage from "./pages/quiz/quiz";
import LeaderboardPage from "./pages/quiz/leaderBoardPage";
import CarbonImageUpload from "./pages/carbonFootPrint/carbonFoorPrint";
import CarbonFootprintLeaderboard from "./pages/carbonFootPrint/CarbonFootprintLeaderboard";
import ProfilePage from "./pages/profilePage/profilePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/login/admin" element={<AdminLogin />} />
            <Route path="/signup" element={<Signup />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/green-zones" 
              element={
                <ProtectedRoute>
                  <GreenZones />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/shop" 
              element={
                <ProtectedRoute>
                  <Shop />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/news" 
              element={
                <ProtectedRoute>
                  <News />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/news/:id" 
              element={
                <ProtectedRoute>
                  <NewsDetail />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="quiz" 
              element={
                <ProtectedRoute>
                  <QuizPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="quiz-leaderboard" 
              element={
                <ProtectedRoute>
                  <LeaderboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="carbon-footprint" 
              element={
                <ProtectedRoute>
                  <CarbonImageUpload />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="carbon-footprint-leaderboard" 
              element={
                <ProtectedRoute>
                  <CarbonFootprintLeaderboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="profile/:userId" 
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              } 
            />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Statistics />} />
              <Route path="dashboard" element={<Statistics />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="shop" element={<ShopManagement />} />
              <Route path="news" element={<NewsManagement />} />
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Footer />
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
