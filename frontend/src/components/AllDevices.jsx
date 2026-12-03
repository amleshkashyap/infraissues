import { useOutletContext } from 'react-router-dom'
import style from './css/all-devices.module.css'
import Modal from "./Modal.jsx";
import AddBuilding from "./AddBuilding.jsx";
import AddDevice from "./AddDevice.jsx";
import {useState} from "react";

function AllDevices() {
    const { devices } = useOutletContext()
    console.log("Reading All Devices");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);


    function getDeviceName(deviceId) {
        const device = devices.find((member) => member.id === deviceId)
        return device ? device.name : deviceId || 'Unassigned'
    }

    return (
        <section className={style.page}>
            <div className={style.heading}>
                <div>
                    <h2>All Devices</h2>
                    <p>Review all the current devices.</p>
                </div>
                <span className={style.count}>{devices.length} total</span>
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
                title="Add New Device"
            >
                <AddDevice
                    onClose={() => setIsCreateModalOpen(false)}
                />
            </Modal>

            <div className={style.tableCard}>
                <div className={style.demoNote}>Devices</div>
                <div className={style.tableScroll}>
                    <table className={style.table}>
                        <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Device Name</th>
                            <th scope="col">Description</th>
                            <th scope="col">Building ID</th>
                            <th scope="col">Floor Number</th>
                            <th scope="col">Category ID</th>
                        </tr>
                        </thead>
                        <tbody>
                        {devices.length === 0 ? (
                            <tr>
                                <td>No Devices Have Been Found.</td>
                            </tr>
                        ) : (
                            devices.map((device) => (
                                <tr key={device.id}>
                                    <td>{device.id}</td>
                                    <td>{device.name}</td>
                                    <td>{device.description}</td>
                                    <td>{device.buildingId}</td>
                                    <td>{device.floor}</td>
                                    <td>{device.categoryId}</td>
                                </tr>
                            )))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}

export default AllDevices
