import React,{useState, useEffect} from 'react';
import {Link} from "react-router-dom";
import "./Home.css";
import { toast } from 'react-toastify';
import axios from "axios";
const Home = () => {

  const[data, setData]= useState([]);

  const loadData = async ()=>{
    try{
      const response= await axios.get("http://localhost:5002/api/get");
      setData(response.data);
    }catch(err){
      console.log("Error fetching data:", err);
      toast.error("Failed to load contacts");
    }
  }

  useEffect(()=>{
    loadData();
  },[]);
  const deleteContact =(id)=>{
    if(window.confirm("Are you sure you want to delete this contact?"))
  axios.delete(`http://localhost:5002/api/remove/${id}`);
toast.success("contact deleted successfully");
setTimeout(()=> loadData(),500);
    }
  return (
    <div style ={{marginTop: "150px"}}>
      <Link to="/addContact">
      <button className="btn btn-contact">Add Contact</button>
      </Link>
      <table className="styled-table">
        <thead>
          <tr>
            <th style={{textAlign:"center"}}>No.</th>
            <th style={{textAlign:"center"}}>Name</th>
            <th style={{textAlign:"center"}}>Email</th>
            <th style={{textAlign:"center"}}>Contact</th>
            <th style={{textAlign:"center"}}>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((i, index) =>{
            return(
              <tr key={i.id}>
                <td>{index + 1}</td>
                <td>{i.name}</td>
                <td>{i.email}</td>
                <td>{i.contact}</td>

                <td>
                  <Link to={`/update/${i.id}`}>
                  <button className="btn btn-edit">
                    Edit
                  </button>
                  </Link>
                  <button className="btn btn-delete" onClick={()=> deleteContact(i.id)}>
                    Delete
                  </button>
                  <Link to={`/view/${i.id}`}>
                  <button className="btn btn-view">
                    view
                  </button>
                  </Link>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <h2>Home</h2>
    </div>
  )
}

export default Home
