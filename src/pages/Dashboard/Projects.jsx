 import React from 'react'
import { Outlet, useOutletContext } from "react-router-dom";
 
function Projects() {
   return (
    <section className='py-4'>
      <Outlet context={useOutletContext()} />
    </section>
     )
 }
 

  export default Projects ;