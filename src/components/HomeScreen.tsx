import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Buttons from "../common/Button/Button.tsx";
import "./style.scss";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

function HomeScreen() {
  const navigate = useNavigate();

  const goToMovieDetails = () => {
    console.log("goto moview");
    navigate("/movie-details"); // Navigate to specific movie
  };

  return (
    <>
      {" "}
      <div className="content">
        <div className="banner-section">
          <Swiper
            spaceBetween={30}
            centeredSlides={true}
            //   autoplay={{
            //     delay: 2500,
            //     disableOnInteraction: false,
            //   }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={require("../../src/assets/imgs/banner1.avif")} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={require("../../src/assets/imgs/banner2.avif")} />
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="movie-list-section">
          <div className="list-section">
            {[1, 2, 3, 4, 5, 6].map((item, index) => (
              <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                  sx={{ height: 140 }}
                  image={require("../../src/assets/imgs/posters/Thalaivan-Thalaivii.avif")}
                  title="green iguana"
                />
                <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                    Thalaivan Thalaivii
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    UA13+ Tamil
                  </Typography>
                </CardContent>
                <CardActions>
                  <Buttons
                    data={{
                      name: "Book Ticket",
                      class: "full-length-button login-button",
                    }}
                    onClick={goToMovieDetails}
                  />
                </CardActions>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default HomeScreen;
