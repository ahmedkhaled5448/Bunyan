import React from 'react'
import { Outlet, useOutletContext } from "react-router-dom";

export default function Developers() {
  return (
        <section className="py-4">
            <Outlet context={useOutletContext()}/>
          </section>
  )
}
``