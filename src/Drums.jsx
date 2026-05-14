import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

// Ha sajat kepet akarsz hasznalni src/assets mappabol:
// import drumImage from "./assets/drum.jpg";

export const Drums = () => {
    const [drums, setDrums] = useState([]);
    const [isFetchPending, setFetchPending] = useState(false);

    useEffect(() => {
        setFetchPending(true);

        axios
            // A Swagger csak dokumentacio. Az adatokat a /drums vegpont adja vissza.
            .get("http://localhost:3000/drums/")
            .then((response) => {
                setDrums(response.data);
            })
            .catch(console.log)
            .finally(() => setFetchPending(false));
    }, []);

    return (
        <div className="p-5 m-auto text-center content bg-ivory">
            {isFetchPending ? (
                <div className="spinner-border"></div>
            ) : (
                <div>
                    <h2>Dobok</h2>
                    {drums.map((drum, index) => (
                        <div className="card col-sm-3 d-inline-block m-1 p-2" key={index}>
                            {/* Kep public mappabol: <img src="/drum.jpg" alt={drum.name} className="card-img-top" /> */}
                            {/* Kep src/assets importtal: <img src={drumImage} alt={drum.name} className="card-img-top" /> */}
                            <p className="text-dark">Dob neve: {drum.name}</p>
                            <p className="text-danger">Márka: {drum.brand}</p>
                            <p className="text-danger">Ár: {drum.price}</p>
                            <p className="text-danger">Mennyiség: {drum.quantity}</p>
                            <div className="card-body">
                                
                                <br />
                                <NavLink to={"/drum/" + drum.id} className="btn btn-primary">
                                    {/* Bootstrap ikon pelda: <i className="bi bi-info-circle"></i> */}
                                    További adatok
                                </NavLink>
                                <NavLink to={"/drums"} className="btn btn-danger">
                                    Vissza
                                </NavLink>
                                <br />
                                
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}