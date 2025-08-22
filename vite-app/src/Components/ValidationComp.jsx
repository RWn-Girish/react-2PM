import { Button } from "react-bootstrap";
import { useState } from "react";

const ValidationComp = () => {
  const initalState = {
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    contactno: "",
  };
  const [inputForm, setInputForm] = useState(initalState);
  const [error, setError] = useState({});

  const handleChanged = (e) => {
    // console.log(e.target)
    const { name, value } = e.target;
    setInputForm({
      ...inputForm,
      [name]: value,
    });
  };

  const validation = () => {
    let formError = {};
    if (inputForm.firstname == "") {
      formError.fname = "First name is not Empty";
    } else if (inputForm.firstname.length <= 5) {
      formError.fname = "Firstname minimum length is 6 characters";
    }
    if (inputForm.lastname == "") {
      formError.lname = "Last name is not Empty";
    }
    if (inputForm.email == "") {
      formError.email = "Email is not Empty";
    }
    if (inputForm.password == "") {
      formError.password = "Password is not Empty";
    } else if (inputForm.password.length < 5) {
      formError.password = "Password minimum length is 5 characters";
    }else {
        let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{5,}$/
        if(!regex.test(inputForm.password)){
            formError.password = "Password invalid Format";
        }
    }
    if (inputForm.contactno == "") {
      formError.contactno = "Contact number is not Empty";
    } else if (inputForm.contactno.length != 10) {
      formError.contactno = "Contact number is only 10 Digits";
    }

    setError(formError);
    return Object.keys(formError).length == 0 ? true : false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validation()) {
      console.log("Submitted...", inputForm);
      setInputForm(initalState);
    }
  };

  return (
    <>
      <h2>Form Validation</h2>
      <form onSubmit={handleSubmit}>
        <lable>FirstName: </lable>
        <input
          type="text"
          name="firstname"
          value={inputForm.firstname}
          onChange={handleChanged}
          style={{borderColor: error.fname ? "red" : ""}}
        placeholder={error.fname ? "Please Firstname enter here" : ""}
        />
        <span>{error.fname ? error.fname : ""}</span>
        <br />
        <br />
        <lable>LastName: </lable>
        <input
          type="text"
          name="lastname"
          value={inputForm.lastname}
          onChange={handleChanged}
        />
        <span>{error.lname ? error.lname : ""}</span>
        <br />
        <br />
        <lable>Email: </lable>
        <input
          type="text"
          name="email"
          value={inputForm.email}
          onChange={handleChanged}
        />
        <span>{error.email ? error.email : ""}</span>
        <br />
        <br />
        <lable>Password: </lable>
        <input
          type="text"
          name="password"
          value={inputForm.password}
          onChange={handleChanged}
        />
        <span>{error.password ? error.password : ""}</span>
        <br />
        <br />
        <lable>ContactNo: </lable>
        <input
          type="text"
          name="contactno"
          value={inputForm.contactno}
          onChange={handleChanged}
        />
        <span>{error.contactno ? error.contactno : ""}</span>
        <br />
        <br />
        {/* <button type="submit">Submit</button> */}
        <Button variant="outline-warning" type="submit">Submit</Button>
      </form>
    </>
  );
};

export default ValidationComp;
