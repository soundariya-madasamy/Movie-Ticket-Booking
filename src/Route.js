import Login from "./components/Authentication/Login.tsx";
import Register from "./components/Authentication/Register.tsx";
import HomeScreen from "./components/HomeScreen.tsx";
import BookingSuccessPage from "./components/MovieManagement/BookingSuccessPage";
import BookingSummary from "./components/MovieManagement/BookingSummary";
import MovieDashboard from "./components/MovieManagement/MovieDashboard";
import MovieDetails from "./components/MovieManagement/MovieDetails";
import SeatSelection from "./components/MovieManagement/SeatSelection";

var routes = [
    { path: "", component: HomeScreen},
    { path: "/dashboard", component: MovieDashboard },
    { path: "/movie-details", component: MovieDetails},
    { path: "/seat-selection", component: SeatSelection},
    { path: "/booking-summary", component: BookingSummary},
    { path: "/booking-success", component: BookingSuccessPage},
    { path: "/register", component: Register},
    { path: "/login", component: Login},
];
export default routes;