import { Route, Routes } from "react-router-dom";
import BasicLayout from "./layouts/BasicLayout.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ExploreCampaigns from "./pages/ExploreCampaigns.jsx";
import CampaignDetails from "./pages/CampaignDetails.jsx";
import DashboardRedirect from "./pages/DashboardRedirect.jsx";
import NotFound from "./pages/NotFound.jsx";
import SupporterHome from "./pages/dashboard/SupporterHome.jsx";
import CreatorHome from "./pages/dashboard/CreatorHome.jsx";
import AdminHome from "./pages/dashboard/AdminHome.jsx";
import AddCampaign from "./pages/dashboard/AddCampaign.jsx";
import MyCampaigns from "./pages/dashboard/MyCampaigns.jsx";
import MyContributions from "./pages/dashboard/MyContributions.jsx";
import PurchaseCredit from "./pages/dashboard/PurchaseCredit.jsx";
import PaymentSuccess from "./pages/dashboard/PaymentSuccess.jsx";
import PaymentHistory from "./pages/dashboard/PaymentHistory.jsx";
import Withdrawals from "./pages/dashboard/Withdrawals.jsx";
import CreatorPaymentHistory from "./pages/dashboard/CreatorPaymentHistory.jsx";
import ManageUsers from "./pages/dashboard/ManageUsers.jsx";
import ManageCampaigns from "./pages/dashboard/ManageCampaigns.jsx";
import WithdrawalRequests from "./pages/dashboard/WithdrawalRequests.jsx";
import Reports from "./pages/dashboard/Reports.jsx";

const Guard = ({ roles, children }) => <ProtectedRoute><RoleRoute roles={roles}>{children}</RoleRoute></ProtectedRoute>;

export default function App() {
  return <Routes>
    <Route element={<BasicLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<ExploreCampaigns />} />
      <Route path="/campaigns/:id" element={<CampaignDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Route>
    <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
      <Route index element={<DashboardRedirect />} />
      <Route path="supporter-home" element={<Guard roles={["supporter"]}><SupporterHome /></Guard>} />
      <Route path="explore-campaigns" element={<Guard roles={["supporter"]}><ExploreCampaigns /></Guard>} />
      <Route path="my-contributions" element={<Guard roles={["supporter"]}><MyContributions /></Guard>} />
      <Route path="purchase-credit" element={<Guard roles={["supporter"]}><PurchaseCredit /></Guard>} />
      <Route path="payment-success" element={<Guard roles={["supporter"]}><PaymentSuccess /></Guard>} />
      <Route path="payment-history" element={<Guard roles={["supporter"]}><PaymentHistory /></Guard>} />
      <Route path="creator-home" element={<Guard roles={["creator"]}><CreatorHome /></Guard>} />
      <Route path="add-campaign" element={<Guard roles={["creator"]}><AddCampaign /></Guard>} />
      <Route path="my-campaigns" element={<Guard roles={["creator"]}><MyCampaigns /></Guard>} />
      <Route path="withdrawals" element={<Guard roles={["creator"]}><Withdrawals /></Guard>} />
      <Route path="creator-payment-history" element={<Guard roles={["creator"]}><CreatorPaymentHistory /></Guard>} />
      <Route path="admin-home" element={<Guard roles={["admin"]}><AdminHome /></Guard>} />
      <Route path="manage-users" element={<Guard roles={["admin"]}><ManageUsers /></Guard>} />
      <Route path="manage-campaigns" element={<Guard roles={["admin"]}><ManageCampaigns /></Guard>} />
      <Route path="withdrawal-requests" element={<Guard roles={["admin"]}><WithdrawalRequests /></Guard>} />
      <Route path="reports" element={<Guard roles={["admin"]}><Reports /></Guard>} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>;
}
