import { useContext, useState } from "react";
import { Modal } from "react-bootstrap";
import BadgerBudsBasketContext from "../contexts/BadgerBudsBasketContext";

export default function BadgerBudSummary(props) {

    const [showModal, setShowModal] = useState(false);
    const { basket, setBasket } = useContext(BadgerBudsBasketContext);
    const isSaved = basket.some(b => b.id === props.id);

    function toggleBasket() {
        if (isSaved) {
            setBasket(basket.filter(b => b.id !== props.id));
        } else {
            setBasket([...basket, { id: props.id, name: props.name, imgId: props.imgId, age: props.age, gender: props.gender, description: props.description, breed: props.breed }]);
        }
    }

    return (
        <>
            <div className="card" style={{
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 4px 15px rgba(27,107,107,0.15)",
                border: "none"
            }}>
                <div style={{ position: "relative" }}>
                    <img
                        className="object-fit-cover w-100 d-block"
                        style={{ height: "220px" }}
                        src={`https://raw.githubusercontent.com/CS571-S25/hw5-api-static-content/main/cats/${props.imgId}`}
                    />
                    <div style={{
                        position: "absolute",
                        bottom: 0, left: 0, right: 0,
                        background: "linear-gradient(transparent, rgba(0,0,0,0.65))",
                        padding: "24px 12px 10px"
                    }}>
                        <h5 style={{ color: "white", margin: 0, fontWeight: "bold", fontSize: "1.3rem" }}>
                            {props.name}
                        </h5>
                    </div>
                </div>

                <div className="card-body" style={{ padding: "12px" }}>
                    <div className="d-flex gap-2 align-items-center">
                        <button
                            onClick={() => setShowModal(true)}
                            className="btn btn-sm flex-grow-1"
                            style={{ backgroundColor: "#2E9E8F", borderColor: "#2E9E8F", color: "white" }}
                        >
                            Show More
                        </button>
                        <button
                            onClick={toggleBasket}
                            style={{
                                background: "none",
                                border: "none",
                                fontSize: "1.6rem",
                                lineHeight: 1,
                                cursor: "pointer",
                                color: isSaved ? "#e05c7a" : "#aaa",
                                padding: "0 4px"
                            }}
                            title={isSaved ? "Remove from basket" : "Add to basket"}
                        >
                            {isSaved ? "♥" : "♡"}
                        </button>
                    </div>
                </div>
            </div>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton style={{ borderBottom: "2px solid #2E9E8F" }}>
                    <Modal.Title style={{ color: "#1B6B6B", fontWeight: "bold" }}>{props.name}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <img
                        className="object-fit-cover w-100 d-block"
                        style={{ height: "280px", borderRadius: "8px", marginBottom: "16px" }}
                        src={`https://raw.githubusercontent.com/CS571-S25/hw5-api-static-content/main/cats/${props.imgId}`}
                    />
                    <p className="mb-1"><strong>Gender:</strong> {props.gender}</p>
                    <p className="mb-1"><strong>Age:</strong> {props.age}</p>
                    <p className="mb-1"><strong>Breed:</strong> {props.breed}</p>
                    <p className="mb-0" style={{ fontSize: "0.9rem", color: "#555", marginTop: "8px" }}>{props.description}</p>
                </Modal.Body>
                <Modal.Footer style={{ borderTop: "2px solid #2E9E8F" }}>
                    <button
                        onClick={toggleBasket}
                        style={{
                            background: "none",
                            border: "none",
                            fontSize: "1.6rem",
                            cursor: "pointer",
                            color: isSaved ? "#e05c7a" : "#aaa"
                        }}
                        title={isSaved ? "Remove from basket" : "Add to basket"}
                    >
                        {isSaved ? "♥" : "♡"}
                    </button>
                    <button
                        className="btn btn-sm"
                        style={{ backgroundColor: "#2E9E8F", borderColor: "#2E9E8F", color: "white" }}
                        onClick={() => setShowModal(false)}
                    >
                        Close
                    </button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
