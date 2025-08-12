
import Header from "./common/Header/Header.tsx";
import { Route, Routes } from "react-router-dom";
import HomeScreen from "./components/HomeScreen.tsx";
import Login from "./components/Authentication/Login.tsx";
import Register from "./components/Authentication/Register.tsx";
import MovieDashboard from "./components/MovieManagement/MovieDashboard.jsx";
import MovieDetails from "./components/MovieManagement/MovieDetails.jsx";
import SeatSelection from "./components/MovieManagement/SeatSelection.jsx";
import BookingSummary from "./components/MovieManagement/BookingSummary.jsx";
import BookingSuccessPage from "./components/MovieManagement/BookingSuccessPage.jsx";

function App() {
  
  return (
   <div>
        <Header/>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<MovieDashboard />} />
          <Route path="/movie-details" element={<MovieDetails />} />
          <Route path="/seat-selection" element={<SeatSelection />} />
          <Route path="/booking-summary" element={<BookingSummary />} />
          <Route path="/booking-success" element={<BookingSuccessPage />} />
        </Routes>
    </div>
  );
}

export default App;
