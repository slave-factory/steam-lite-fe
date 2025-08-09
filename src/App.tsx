import { BrowserRouter, Route, Routes } from "react-router-dom";

import Client from "./components/Client";
import Footer from "./components/Footer";
import FindPw from "./components/FindPw.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Client />
              <FindPw />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
