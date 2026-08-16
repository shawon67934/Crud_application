import React, { useState, useEffect } from 'react';
import { useParams, Link } from "react-router-dom";
import "./View.css";
import { toast } from "react-toastify";
import axios from 'axios';

const View = () => {
    const [contact, setContact] = useState({
        name: "",
        email: "",
        contact: ""
    });
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:5002/api/get/${id}`)
                .then((resp) => {
                    if (resp.data && resp.data.length > 0) {
                        setContact(resp.data[0]);
                    }
                })
                .catch(err => {
                    console.log(err);
                    toast.error("Failed to load contact details");
                });
        }
    }, [id]);

    return (
        <div className="view-container">
            <div className="view-card">
                <h1>Contact Details</h1>
                
                <div className="detail-item">
                    <label>Name:</label>
                    <p>{contact.name}</p>
                </div>

                <div className="detail-item">
                    <label>Email:</label>
                    <p>{contact.email}</p>
                </div>

                <div className="detail-item">
                    <label>Contact:</label>
                    <p>{contact.contact}</p>
                </div>

                <div className="button-group">
                    <Link to={`/update/${id}`}>
                        <button className="btn btn-edit">Edit</button>
                    </Link>
                    <Link to="/">
                        <button className="btn btn-back">Back to Home</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default View;
