import { useContext } from "react";
import { Row, Col } from "react-bootstrap";
import BadgerBudsBasketContext from "../../../contexts/BadgerBudsBasketContext";
import BadgerBudSummary from "../../BadgerBudSummary";

export default function BadgerBudsBasket() {

    const { basket } = useContext(BadgerBudsBasketContext);

    return <div className="container">
        <h1>Favorite Badger Buds</h1>
        <p>These cute cats could be all yours!</p>
        {basket.length === 0
            ? <p style={{ color: "#888" }}>No cats saved yet. Press ♡ on a cat to add them here!</p>
            : <Row>
                {basket.map(bud => (
                    <Col key={bud.id} xs={12} sm={6} md={4} lg={3} style={{ padding: "20px" }}>
                        <BadgerBudSummary id={bud.id} name={bud.name} imgId={bud.imgId} age={bud.age} gender={bud.gender} description={bud.description} breed={bud.breed} />
                    </Col>
                ))}
            </Row>
        }
    </div>
}
