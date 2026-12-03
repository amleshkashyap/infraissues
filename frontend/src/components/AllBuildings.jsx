import { useOutletContext } from 'react-router-dom'
import style from './css/all-buildings.module.css'
import Modal from "./Modal.jsx";
import AddCategory from "./AddCategory.jsx";
import {useState} from "react";
import AddBuilding from "./AddBuilding.jsx";

function AllBuildings() {
    const { buildings } = useOutletContext()
    console.log("Reading All Buildings");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    function getBuildingName(buildingId) {
        const building = buildings.find((member) => member.id === buildingId)
        return building ? building.name : buildingId || 'Unassigned'
    }

    return (
        <section className={style.page}>
            <div className={style.heading}>
                <div>
                    <h2>All Buildings</h2>
                    <p>Review all the current buildings.</p>
                </div>
                <span className={style.count}>{buildings.length} total</span>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className={style.submitButton}
                    type="submit"
                >
                    + Create New
                </button>
            </div>

            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Add New Building"
            >
                <AddBuilding
                    onClose={() => setIsCreateModalOpen(false)}
                />
            </Modal>

            <div className={style.tableCard}>
                <div className={style.demoNote}>Buildings</div>
                <div className={style.tableScroll}>
                    <table className={style.table}>
                        <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Building Name</th>
                            <th scope="col">Description</th>
                            <th scope="col">Floors</th>
                        </tr>
                        </thead>
                        <tbody>
                        {buildings.length === 0 ? (
                            <tr>
                                <td>No Buildings Have Been Found.</td>
                            </tr>
                        ) : (
                            buildings.map((building) => (
                                <tr key={building.id}>
                                    <td>{building.id}</td>
                                    <td>{building.name}</td>
                                    <td>{building.description}</td>
                                    <td>{building.floors}</td>
                                </tr>
                            )))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}

export default AllBuildings
