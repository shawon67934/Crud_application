import React,{useState, useEffect} from 'react';
import{useNavigate, useParams, Link} from "react-router-dom"
import "./AddEdit.css";
import {toast} from "react-toastify";
import axios from 'axios';

const initialState ={
    name:"",
    email:"",
    contact:""
};

const AddEdit = () => {
    const[state,setState]=useState(initialState);
    const navigate = useNavigate();
    const{id}= useParams();
    const{name, email, contact}= state;
    useEffect(()=>{
        if(id){
            axios.get(`http://localhost:5002/api/get/${id}`).then((resp)=> setState({...resp.data[0]})).catch(err => console.log(err));
        }
    },[id])

    const handleSubmit= (e)=>{
        e.preventDefault();
        if(!name || !email || !contact){
            toast.error("Please fill all fields");
        }else if(id){
            axios.put(`http://localhost:5002/api/update/${id}`, {
                name,
                email,
                contact
            }).then(()=>{
                setState(initialState);
                toast.success("Contact Updated Successfully");
                navigate("/");
            }).catch((err)=> toast.error("Error: " + err));
        }else{
            axios.post("http://localhost:5002/api/post", {
                name,
                email,
                contact
            }).then(()=>{
                setState(initialState);
                toast.success("Contact Added Successfully");
                navigate("/");
            }).catch((err)=> toast.error("Error: " + err));
        }
    };

    const handleInputChange=(e)=>{
        const{name, value}= e.target;
        setState({...state,[name]:value});
    }
  return (
    <div style={{marginTop: "100px"}}>
     
     <form style={{
        margin:"auto",
        padding: "15px",
        maxWidth:"400px",
        alignContent:"center"
     }}
     onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
        type="text"
        id="name"
        name="name"
        placeholder='Your name....'
        value={name || ""}
        onChange={handleInputChange}/>

         <label htmlFor="email">Email</label>
        <input
        type="text"
        id="email"
        name="email"
        placeholder='Your email....'
        value={email}
        onChange={handleInputChange}/>

         <label htmlFor="contact">Contact</label>
        <input
        type="text"
        id="contact"
        name="contact"
        placeholder='Enter Contact....'
        value={contact}
        onChange={handleInputChange}/>
        
        <button type="submit" className="btn btn-submit">Submit</button>
     </form>
    </div>
  )
}

export default AddEdit
