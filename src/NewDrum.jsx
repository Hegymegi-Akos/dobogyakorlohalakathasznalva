import { useNavigate } from "react-router-dom";
import axios from "axios";

export const NewDrum = () => {

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            // Uj dob felvitele: POST /drums
            await axios.post("http://localhost:3000/drums/", {
                name: event.target.elements.name.value,
                brand: event.target.elements.brand.value,
                price: event.target.elements.price.value,
                quantity: event.target.elements.quantity.value,
            });

            navigate("/");
        } 
        catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="p-5 content bg-whitesmoke text-center">
            <h2>Új dob felvitele</h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Dob neve:</label>
                    <div className="col-sm-9">
                        <input type="text" name="name" className="form-control" />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Dob márkája:</label>
                    <div className="col-sm-9">
                        <input type="text" name="brand" className="form-control" />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Ára:</label>
                    <div className="col-sm-9">
                        <input type="text" name="price" className="form-control" />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Készlet</label>
                    <div className="col-sm-9">
                        <input type="text" name="quantity" className="form-control" />
                    </div>
                </div>
                <button type="submit" className="btn btn-success">
                    Küldés
                </button>

            </form>
        </div>
    );
};