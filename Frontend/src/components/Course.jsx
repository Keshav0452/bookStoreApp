import React from "react";
import { useState,useEffect } from "react";
import Cards from "./Cards";
import {Link} from "react-router-dom";
import axios from "axios";
function Course() {
  const [book,setBook]= useState([]);
  useEffect(()=>{
    const getBook = async ()=>{
      try {
        const res = await axios.get("http://localhost:8000/book");
        console.log(res.data);
        setBook(res.data);

      } catch (error) {
        console.log("Error ",error);
      }
    }
    getBook();
  },[]);
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className="mt-28 items-center justify-center text-center">
          <h1 className="text-3xl m-2 font-semibold md:text-4xl">
            We're delighted to have you{" "}
            <span className="text-pink-500">Here! :)</span>
          </h1>
          <p className="mt-12">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facere
            molestias repudiandae reprehenderit inventore consequatur temporibus
            explicabo eos, culpa aspernatur odit quod iste commodi, optio, eius
            ipsam. Voluptas cumque vel, quisquam explicabo deleniti eius culpa
            blanditiis laudantium necessitatibus ipsam repellendus accusantium
            facilis, inventore, expedita enim sequi consectetur veniam ea
            facere? Voluptatum!
          </p>
          <Link to="/">
          <button className="bg-pink-500 text-white px-4 py-3 mt-7 rounded-md hover:bg-pink-700" >Back</button>
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3  gap-3">
            {
                book.map((item)=>(
                    <Cards key={item.id} item={item} />
                ))
            }
        </div>
      </div>
    </>
  );
}

export default Course;
