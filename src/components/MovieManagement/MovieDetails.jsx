import Buttons from "../../common/Button/Button.tsx";
import { Col, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import "../../App.scss";
import "./../style.scss";

function MovieDetails() {
    const playVideo = <FontAwesomeIcon icon={faPlay} />;
    
    return (
        <><div className="content">
            <Row className="movie-content">
                <Col xs={6} md={6} className="col-6">
                    <div class="movie-detail">
                        <div className="movieName">
                            <h3>Thalaivan Thalaivi</h3>
                            <div className="subHeading">
                                <span>UA13+</span>
                                <span>2 hrs 20 mins</span>
                            </div>
                            <div className="movieGenere">
                                Drama, Romance, Comedy
                            </div>
                            <div className="language">Tamil</div>
                        </div>
                        <Buttons  data={{
                            name: "Watch Trailer",
                            class: "trailer-btn",
                            icon: playVideo
                            }}
                        >
                        </Buttons>
                    </div> 
                </Col>
                
                <Col xs={6} md={6} className="col-6">
                    <div class="movie-banner">
                        <img src={require("../../../src/assets/imgs/posters/Thalaivan-Thalaivii.avif")}/>
                    </div>
                </Col>
            </Row>

            <div>
                <Row>
                    <Col md={4}>
                    <div className="cal-display">
                        <div className="month-name">AUG</div>
                       { [1,2,3].map((data,index)=>(
                            <div className="cinema-dates">
                            <div className="day">Sun</div>
                            <div className="date">10</div>
                        </div>
                        ))}
                    </div>
                    </Col>
                    <Col md={8}>
                    <div>

                    </div>
                    </Col>
                </Row>
                
            </div>
        </div></>
    )
}

export default MovieDetails;