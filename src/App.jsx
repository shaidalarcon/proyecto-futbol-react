import { Route, Routes } from "react-router-dom";
import { Box, Flex } from "@chakra-ui/react"; // 1. Importamos Box y Flex
import Home from "./pages/Home";
import Teams from "./pages/Teams";
import TeamDetail from "./pages/TeamDetail";
import Predictions from "./pages/Predictions";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const App = () => {
  return (
    <Flex direction="column" minH="100vh">
      
      <Navbar />

      <Box flex="1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/teams/:id" element={<TeamDetail />} />
          <Route path="/predictions" element={<Predictions />} />
        </Routes>
      </Box>

      <Footer />
      
    </Flex>
  );
};

export default App;
