import { useEffect, useState } from 'react';
import {Button, Container, Table} from 'react-bootstrap';
import { getStorageData, setStorageData } from '../Services/localSotrageData';
import { useNavigate } from 'react-router';

const Home = () => {
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();
    const handleEdit = (id) => {
        navigate(`/edit-employee/${id}`);
    }

    const handleDelete = (id) => {
        let updateData = employees.filter(emp => emp.id != id);
        setStorageData(updateData);
        setEmployees(updateData);
    }   

    useEffect(() => {
        setEmployees(getStorageData());
    }, []);
    return (
        <>
            <Container>
                <h2>Home Page</h2>
                <Table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Firstname</th>
                            <th>Lastname</th>
                            <th>Gender</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>ContactNo</th>
                            <th colSpan={2}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            employees.map(emp => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.firstname}</td>
                                    <td>{emp.lastname}</td>
                                    <td>{emp.gender}</td>
                                    <td>{emp.email}</td>
                                    <td>{emp.role}</td>
                                    <td>{emp.contactNo}</td>
                                    <td><Button onClick={()=> handleEdit(emp.id)}>Edit</Button></td>
                                    <td><Button onClick={() => handleDelete(emp.id)}>Delete</Button></td>
                                </tr>
                            ))
                        }
                    </tbody>
                </Table>
            </Container>
        </>
    )
};

export default Home;