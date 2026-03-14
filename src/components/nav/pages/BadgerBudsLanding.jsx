import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function BadgerBudsLanding(props) {

    return <div>
        <div style={{
            background: "linear-gradient(135deg, #32161F 0%, #1B4A45 100%)",
            color: "white",
            padding: "72px 32px",
            marginBottom: "32px",
            textAlign: "center"
        }}>
            <h1 style={{ fontWeight: "bold", fontSize: "2.8rem", letterSpacing: "0.03em", marginBottom: "4px" }}>
                Welcome to Badger Buddies!
            </h1>
            <div style={{ width: "60px", height: "3px", backgroundColor: "#2E9E8F", margin: "16px auto" }} />
            <p style={{ fontSize: "1.15rem", opacity: 0.85, maxWidth: "480px", margin: "0 auto 28px" }}>
                Helping cats in Madison find their forever home.
            </p>
            <Link to="/available-cats" style={{ textDecoration: "none" }}>
                <button style={{
                    backgroundColor: "#2E9E8F",
                    color: "white",
                    border: "none",
                    padding: "10px 28px",
                    borderRadius: "6px",
                    fontSize: "1rem",
                    fontWeight: "500",
                    cursor: "pointer"
                }}>
                    Meet the Cats
                </button>
            </Link>
        </div>

        <Container>
            <Row className="align-items-center gy-4">
                <Col xs={12} lg={6}>
                    <div style={{
                        backgroundColor: "white",
                        borderRadius: "12px",
                        padding: "28px",
                        boxShadow: "0 4px 15px rgba(27,107,107,0.1)"
                    }}>
                        <h3 style={{ color: "#1B6B6B", fontWeight: "bold", marginBottom: "16px" }}>About Us</h3>
                        <p>Badger Buddies is a website for cats on <a href="https://www.madisoncatproject.org/" style={{ color: "#2E9E8F", fontWeight: "500" }}>The Madison Cat Project</a>.</p>
                        <p>This information is current as of <strong>February 20th, 2025.</strong></p>
                        <p style={{ marginBottom: "24px" }}>
                            Interested in adopting a cat?{" "}
                            <a target="_blank" href="https://www.madisoncatproject.org/browse-indoor" style={{ color: "#2E9E8F", fontWeight: "500" }}>See them here!</a>
                        </p>

                        <div style={{
                            borderLeft: "4px solid #2E9E8F",
                            paddingLeft: "16px",
                            backgroundColor: "#F0FAF8",
                            borderRadius: "0 8px 8px 0",
                            padding: "16px 16px 16px 20px"
                        }}>
                            <h5 style={{ color: "#1B6B6B", marginBottom: "8px" }}>From the Madison Cat Project...</h5>
                            <p style={{ fontSize: "0.95rem", color: "#555", marginBottom: 0, fontStyle: "italic" }}>
                                "Madison Cat Project saves cats through partnerships with other shelters and our community. Whether it's partnering with area shelters to bring in cats who need another chance or supporting farmers and other folks who need help managing their outdoor cat colonies by offering affordable spay/neuter surgeries and rehoming options, we help hundreds of cats (and people) each year!"
                            </p>
                        </div>
                    </div>
                </Col>

                <Col xs={12} lg={6}>
                    <div style={{
                        backgroundColor: "white",
                        borderRadius: "12px",
                        padding: "28px",
                        boxShadow: "0 4px 15px rgba(27,107,107,0.1)"
                    }}>
                        <h3 style={{ color: "#1B6B6B", fontWeight: "bold", marginBottom: "16px" }}>Learn More</h3>
                        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: "8px" }}>
                            <iframe
                                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                                src="https://www.youtube.com/embed/RK65p_-n3z0?si=ta9VsCE5d72Sjtk6"
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    </div>
}
