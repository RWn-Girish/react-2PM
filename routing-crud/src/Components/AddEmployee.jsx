import { useState } from "react";
import { useNavigate } from 'react-router'
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { getStorageData, setStorageData } from "../Services/localSotrageData";
import generateUniqueId from 'generate-unique-id';

const AddEmployee = () => {
    const intialState = {
        id: "",
        firstname: "",
        lastname:"",
        email:"",
        password:"",
        contactNo:"",
        role:"",
        gender:"",
    }
    const [inputForm, setInputForm] = useState(intialState);
    const navigate = useNavigate();

    const handelChanged = (e) => {
        const {name, value} = e.target;
        setInputForm({
            ...inputForm,
            [name]: value
        })
    };
  const handleSubmit = (e) => {
    e.preventDefault();

    // let id = Math.floor(Math.random() * 1000000)  // manually
    let id = generateUniqueId({
        length: 6,
        useLetters: false
      });
      inputForm.id = id;
    console.log("Submit", inputForm);

    let oldData = getStorageData();
    oldData.push(inputForm);
    setStorageData(oldData);

    setInputForm(intialState);
    navigate("/")
  };
  return (
    <>
      <Container >
        <h2 className="my-4">Add Employee Page</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group as={Row} className="mb-3" >
            <Form.Label column sm="2">
              Firstname
            </Form.Label>
            <Col sm="8">
              <Form.Control type="text" name="firstname" value={inputForm.firstname} onChange={handelChanged} placeholder="Enter First Name" />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Lastname
            </Form.Label>
            <Col sm="8">
              <Form.Control type="text" name="lastname" value={inputForm.lastname} onChange={handelChanged} placeholder="Enter Last Name" />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Email
            </Form.Label>
            <Col sm="8">
              <Form.Control type="text" name="email" value={inputForm.email} onChange={handelChanged} placeholder="Enter Email" />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className="mb-3" >
            <Form.Label column sm="2">
              Password
            </Form.Label>
            <Col sm="8">
              <Form.Control type="password" name="password" value={inputForm.password} onChange={handelChanged} placeholder="Enter Password" />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className="mb-3" >
            <Form.Label column sm="2">
              Gender
            </Form.Label>
            <Col sm="2">
              <Form.Check inline label="Male" name="gender" type="radio" value={"Male"}  onChange={handelChanged}/>
              <Form.Check inline label="Female" name="gender" type="radio" value={"Female"} onChange={handelChanged} />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Role
            </Form.Label>
            <Col sm="8">
              <Form.Select aria-label="Default select example" name="role" onChange={handelChanged}>
                    <option>Select Your Role</option>
                    <option value="Admin">Admin</option>
                    <option value="HR">HR</option>
                    <option value="Manager">Manager</option>
                    <option value="Worker">Worker</option>
                </Form.Select>
            </Col>
          </Form.Group>
          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Contact No
            </Form.Label>
            <Col sm="8">
              <Form.Control type="text" name="contactNo" value={inputForm.contactNo} onChange={handelChanged} placeholder="Enter Contact No" />
            </Col>
          </Form.Group>
          <Button type="submit">Add Employee</Button>
        </Form>
      </Container>
    </>
  );
};

export default AddEmployee;
