import { BrowserRouter, Routes, Route } from "react-router-dom";
import WorkspaceLayout from "./layouts/WorkspaceLayout";
import Office from "./pages/Office";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/workspace" element={<WorkspaceLayout />}>
          <Route index element={<Office />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
