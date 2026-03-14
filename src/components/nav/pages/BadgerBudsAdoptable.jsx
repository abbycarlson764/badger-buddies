import { useContext, useMemo, useState } from "react";
import { Row, Col, Pagination, Form } from "react-bootstrap";
import BadgerBudsDataContext from "../../../contexts/BadgerBudsDataContext";
import BadgerBudSummary from "../../BadgerBudSummary";

const BUDS_PER_PAGE = 8;

export default function BadgerBudsAdoptable() {

    const buds = useContext(BadgerBudsDataContext);
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState("");
    const [genderFilter, setGenderFilter] = useState("All");
    const [breedFilter, setBreedFilter] = useState("All");

    const breeds = useMemo(() => ["All", ...new Set(buds.map(b => b.breed))].sort(), [buds]);

    const filteredBuds = buds.filter(bud => {
        const matchesSearch = bud.name.toLowerCase().includes(search.toLowerCase());
        const matchesGender = genderFilter === "All" || bud.gender === genderFilter;
        const matchesBreed = breedFilter === "All" || bud.breed === breedFilter;
        return matchesSearch && matchesGender && matchesBreed;
    });

    const totalPages = Math.ceil(filteredBuds.length / BUDS_PER_PAGE);
    const visibleBuds = filteredBuds.slice((currentPage - 1) * BUDS_PER_PAGE, currentPage * BUDS_PER_PAGE);

    function handleFilterChange(setter) {
        return (e) => {
            setter(e.target.value);
            setCurrentPage(1);
        };
    }

    return <div className="container">
        <h1>Available Badger Buds</h1>
        <p>The following cats are looking for a loving home! Could you help?</p>

        <div className="d-flex gap-3 mb-4 flex-wrap">
            <Form.Control
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={handleFilterChange(setSearch)}
                style={{ maxWidth: "220px", borderColor: "#5BB8A8" }}
            />
            <Form.Select
                value={genderFilter}
                onChange={handleFilterChange(setGenderFilter)}
                style={{ maxWidth: "160px", borderColor: "#5BB8A8" }}
            >
                <option value="All">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </Form.Select>
            <Form.Select
                value={breedFilter}
                onChange={handleFilterChange(setBreedFilter)}
                style={{ maxWidth: "200px", borderColor: "#5BB8A8" }}
            >
                {breeds.map(breed => (
                    <option key={breed} value={breed}>{breed === "All" ? "All Breeds" : breed}</option>
                ))}
            </Form.Select>
        </div>

        {filteredBuds.length === 0
            ? <p style={{ color: "#888" }}>No cats match your search. Try different filters!</p>
            : <>
                <Row>
                    {visibleBuds.map((bud) => (
                        <Col key={bud.id} xs={12} sm={6} md={4} lg={3} style={{ padding: "20px" }}>
                            <BadgerBudSummary id={bud.id} name={bud.name} imgId={bud.imgIds[0]} age={bud.age} gender={bud.gender} description={bud.description} breed={bud.breed} />
                        </Col>
                    ))}
                </Row>
                <Pagination className="justify-content-center mt-4">
                    <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
                    <Pagination.Prev onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1} />
                    {Array.from({ length: totalPages }, (_, i) => (
                        <Pagination.Item key={i + 1} active={currentPage === i + 1} onClick={() => setCurrentPage(i + 1)}>
                            {i + 1}
                        </Pagination.Item>
                    ))}
                    <Pagination.Next onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages} />
                    <Pagination.Last onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />
                </Pagination>
            </>
        }
    </div>
}
