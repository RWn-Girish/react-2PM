import { useEffect, useState } from "react";
import { useNavigate, useParams } from 'react-router'
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { getStorageData, setStorageData } from "../Services/localSotrageData";
import generateUniqueId from 'generate-unique-id';

const EditEmployee = () => {
    const {id} = useParams();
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
    console.log("Submit", inputForm);

    let oldData = getStorageData();
    
    let updateData = oldData.map(emp => {
        if(emp.id == inputForm.id){
            return inputForm
        }else{
            return emp;
        }
    })
    setStorageData(updateData);
    setInputForm(intialState);
    navigate("/")
  };

  useEffect(() => {
    let data = getStorageData();
    let record = data.find(emp => emp.id == id);
    setInputForm(record)
  }, [id]);

  return (
    <>
      <Container >
        <h2 className="my-4">Edit Employee Page</h2>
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
              <Form.Check inline label="Male" name="gender" type="radio" value={"Male"}  onChange={handelChanged} checked={inputForm.gender == "Male"}/>
              <Form.Check inline label="Female" name="gender" type="radio" value={"Female"} onChange={handelChanged} checked={inputForm.gender == "Female"} />
            </Col>
          </Form.Group>
          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Role
            </Form.Label>
            <Col sm="8">
              <Form.Select aria-label="Default select example" name="role" onChange={handelChanged}>
                    <option>Select Your Role</option>
                    <option value="Admin" selected={inputForm.role == 'Admin'}>Admin</option>
                    <option value="HR"  selected={inputForm.role == 'HR'}>HR</option>
                    <option value="Manager"  selected={inputForm.role == 'Manager'}>Manager</option>
                    <option value="Worker"  selected={inputForm.role == 'Worker'}>Worker</option>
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
          <Button type="submit">Update Employee</Button>
        </Form>
      </Container>
    </>
  );
};

export default EditEmployee;
