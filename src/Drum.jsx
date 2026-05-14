import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import axios from "axios";

export const Drum =()=> {

    // Az URL-bol kiolvassuk az id-t: /drum/:Id
    const params = useParams();
    const id = params.Id;

    // Ebben taroljuk az egy konkret dob adatait.
    const[drum,setDrum] = useState([]);

    // Ez jelzi, hogy eppen toltodik-e az adat.
    const[isPending, setPending] = useState(false);

    // Amikor az id valtozik, ujra lekerjuk az adott dobot a szerverrol.
    useEffect(() => {
        setPending(true);
        (async () => {
            try {
        // Egy konkret dob lekerese id alapjan: GET /drums/{id}
        const res= await axios.get(`http://localhost:3000/drums/${id}`);
            setDrum(res.data);
        }
        catch(error) {
            console.log(error);
        }
        finally {
            setPending(false);
        }
    })
    ();
 }, [id]);

    return (
        <div className="p-5 m-auto text-center content bg-lavender">
            {/* Amig toltodik az adat, spinner jelenik meg. */}
            {isPending || !drum.id ? (
                <div className="spinner-border"></div>
            ) : (
                            /* Ha megjott az adat, kartyan jelenitjuk meg. */
                            <div className="card p-3">
                                <div className="card-body">
                            <p className="text-dark">Dob neve: {drum.name}</p>
                            <p className="text-danger">Márka: {drum.brand}</p>
                            <p className="text-danger">Ár: {drum.price}</p>
                            <p className="text-danger">Mennyiség: {drum.quantity}</p>
                                
                                <br />
                                <NavLink key={drum.id} to={"/drums"}>
                                    <button className="btn btn-primary">Vissza</button>
                                </NavLink>
                                <br />
                                  </div>
                                    
                            </div>
                        
                    )}
                </div>
            );
}