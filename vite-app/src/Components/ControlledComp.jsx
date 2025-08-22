import { useState } from "react";
import { useParams } from "react-router";

const ControllComp = () => {
    const {id} = useParams();
    console.log('ID: ', id);
    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Submit", fname, lname, email);
    }   
    return (
        <>
            <h2>Controlled Component : {id}</h2>
            <form onSubmit={handleSubmit}>
                <label>Firstname: </label>
                <input type="text" value={fname} onChange={(e) => setFname(e.target.value)} />
                <br />
                <br />
                <label>lastname: </label>
                <input type="text" value={lname} onChange={(e) => setLname(e.target.value)} />
                <br />
                <br />
                <label>email: </label>
                <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
                <br />
                <br />
                <button type="submit">Submit</button>
            </form>
        </>
    )
};


export default ControllComp;