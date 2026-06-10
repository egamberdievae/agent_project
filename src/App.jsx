import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useAppStore } from "./store/useAppStore"
import { ErrorBoundary, NotFoundPage } from "./components/ui/ErrorBoundary"
import LoginPage from "./pages/Login"
import AdminLayout from "./pages/admin/AdminLayout"
import AdminDashboard from "./pages/admin/Dashboard"
import AdminStores from "./pages/admin/Stores"
import AdminCatalog from "./pages/admin/Catalog"
import AdminDebt from "./pages/admin/Debt"
import AdminReport from "./pages/admin/Report"
import AdminAgents from "./pages/admin/Agents"
import AdminSettings from "./pages/admin/Settings"
import AgentLayout from "./pages/agent/AgentLayout"
import AgentHome from "./pages/agent/Home"
import AgentMap from "./pages/agent/Map"
import AgentCatalog from "./pages/agent/Catalog"
import AgentDebt from "./pages/agent/Debt"
import AgentReport from "./pages/agent/Report"
import AgentNewStore from "./pages/agent/NewStore"
import Toast from "./components/ui/Toast"

function PrivateRoute({ children, role }) {
  const user = useAppStore(s => s.user)
  if (!user) return <Navigate to="/login" replace/>
  if (role && user.role !== role) return <Navigate to={user.role === "admin" ? "/admin" : "/agent"} replace/>
  return children
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Toast/>
        <Routes>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/admin" element={<PrivateRoute role="admin"><AdminLayout/></PrivateRoute>}>
            <Route index element={<AdminDashboard/>}/>
            <Route path="stores" element={<AdminStores/>}/>
            <Route path="catalog" element={<AdminCatalog/>}/>
            <Route path="debt" element={<AdminDebt/>}/>
            <Route path="report" element={<AdminReport/>}/>
            <Route path="agents" element={<AdminAgents/>}/>
            <Route path="settings" element={<AdminSettings/>}/>
          </Route>
          <Route path="/agent" element={<PrivateRoute role="agent"><AgentLayout/></PrivateRoute>}>
            <Route index element={<AgentHome/>}/>
            <Route path="map" element={<AgentMap/>}/>
            <Route path="catalog" element={<AgentCatalog/>}/>
            <Route path="debt" element={<AgentDebt/>}/>
            <Route path="report" element={<AgentReport/>}/>
            <Route path="new-store" element={<AgentNewStore/>}/>
          </Route>
          <Route path="/" element={<Navigate to="/login" replace/>}/>
          <Route path="*" element={<NotFoundPage/>}/>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
