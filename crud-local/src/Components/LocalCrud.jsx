import { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row, Table } from "react-bootstrap";
import { FiDelete, FiEdit } from "react-icons/fi";
import  generateUniqueId  from "generate-unique-id";

const getStorageData = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

const LocalCrud = () => {
  const initalState = {
    id: "",
    fname: "",
    lname: "",
    email: "",
    password: "",
    contactNo: "",
  };
  const [inputForm, setInputForm] = useState(initalState);
  const [users, setUsers] = useState(getStorageData);
  const [isEdit, setIsEdit] = useState(false);

  const handleChanged = (e) => {
    const { name, value } = e.target;
    setInputForm({
      ...inputForm,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(isEdit){
      let data = getStorageData();
      let updatedData = data.map(user => {
        if(user.id == inputForm.id){
          return inputForm
        }else{
          return user;
        }
      });
      setUsers(updatedData);
      setIsEdit(false);
    }else{
      let id = generateUniqueId({
      length: 6,
      useLetters: false,
    });

    inputForm.id = id;
    setUsers([...users, inputForm]);
    }

     setInputForm(initalState);
  };

  const handelDelete = (id) => {
    let data = getStorageData();
    data = data.filter(user => user.id != id)
    // console.log(data);
    setUsers(data);
  }
 
  const handelEdit = (id) => {
    let data = getStorageData();
    let rec = data.find(user => user.id == id)
    // console.log(rec);
    setInputForm(rec);
    setIsEdit(true);
  }

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);
  return (
    <>
      <Container>
        <h1>{isEdit ? "Edit" : "Add"} User Information</h1>
        <Form onSubmit={handleSubmit} className="mt-4">
          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Firstname
            </Form.Label>
            <Col sm="8">
              <Form.Control
                type="text"
                name="fname"
                value={inputForm.fname}
                onChange={handleChanged}
                placeholder="Enter Firstname Here"
              />
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Lastname
            </Form.Label>
            <Col sm="8">
              <Form.Control
                type="text"
                name="lname"
                value={inputForm.lname}
                onChange={handleChanged}
                placeholder="Enter Lastname Here"
              />
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Email
            </Form.Label>
            <Col sm="8">
              <Form.Control
                type="text"
                name="email"
                value={inputForm.email}
                onChange={handleChanged}
                placeholder="Enter Email Here"
              />
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Password
            </Form.Label>
            <Col sm="8">
              <Form.Control
                type="text"
                name="password"
                value={inputForm.password}
                onChange={handleChanged}
                placeholder="Enter Password Here"
              />
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              Contact No
            </Form.Label>
            <Col sm="8">
              <Form.Control
                type="text"
                name="contactNo"
                value={inputForm.contactNo}
                onChange={handleChanged}
                placeholder="Enter Contact No Here"
              />
            </Col>
          </Form.Group>
          <Button variant="primary" type="submit">
           {isEdit ? "Update" : "Add"} User
          </Button>
        </Form>

        <hr/>
        <h2>User Details</h2>
         <Table striped bordered hover>
            <thead>
              <tr>
                <th>#</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Password</th>
                <th>ContactNo</th>
                <th colSpan={2}>Actions</th>
              </tr>
            </thead>
            <tbody>
                {
                  users.map(user => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.fname}</td>
                      <td>{user.lname}</td>
                      <td>{user.email}</td>
                      <td>{user.password}</td>
                      <td>{user.contactNo}</td>
                      <td><Button onClick={() => handelEdit(user.id)} variant="warning"><FiEdit /></Button></td>
                      <td><Button onClick={() => handelDelete(user.id)} variant="danger"><FiDelete /></Button></td>
                    </tr>
                  ))
                }
            </tbody>
          </Table>
      </Container>
    </>
  );
};

export default LocalCrud;
