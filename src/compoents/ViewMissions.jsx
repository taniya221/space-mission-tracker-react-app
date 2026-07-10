import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewMissions = () => {

    const [data, changeData] = useState([])
    const fetchData = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/mission.json").then(
            (response) => {
                changeData(response.data)
            }
        ).catch()
    }

    useEffect(
        () => {
            fetchData()
        }, []
    )
    return (
        <div>
            <NavigationBar />
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                        <div className="row g-3">

                            {
                                data.map(
                                    (Value, Index) => {
                                        return (
                                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                                                <div className="card">
                                                    <img src={Value.image} className="card-img-top" alt="..." height="250px" width="250px" />
                                                    <div className="card-body">
                                                        <h5 className="card-title">Card title</h5>
                                                        <strong>Mission ID :</strong>{Value.missionId}<br />
                                                        <strong>MissionName :</strong>{Value.missionName}<br />
                                                        <strong>Agency :</strong>{Value.agency}<br />
                                                        <strong>LaunchVechicle :</strong>{Value.launchVechile}<br />
                                                        <strong>Destination :</strong>{Value.destination}<br />
                                                        <strong>MissionType :</strong>{Value.missionType}<br />
                                                        <strong>BudgetCrores :</strong>{Value.budgetCrores}<br />
                                                        <strong>Launch Year :</strong>{Value.launchYear}<br />
                                                        <strong>Status :</strong>{Value.status}<br />
                                                        <strong>Status :</strong>{" "}
                                                        <span>
                                                            {Value.status === "Active" ? (
                                                                <span style={{ color: "green" }}>Active</span>
                                                            ) : Value.status === "Upcoming" ? (
                                                                <span style={{ color: "blue" }}>Upcoming</span>
                                                            ) : (
                                                                <span style={{ color: "gray" }}>Completed</span>
                                                            )}
                                                        </span>
                                                        <br />
                                                        <strong>Description :</strong>{Value.description}<br />
                                                        <button className="btn btn-primary">View Details</button>

                                                    </div>
                                                </div>

                                            </div>
                                        )
                                    }
                                )
                            }


                        </div>
                    </div>
                </div>
            </div>
        </div>


    )
}

export default ViewMissions