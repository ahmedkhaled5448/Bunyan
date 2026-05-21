import React from 'react'
import { useOutletContext } from 'react-router-dom'
export default function FormDashboard({pageName}) {
      const { setActiveTypingPage } = useOutletContext();
    const handleInputChange = () => {
        setActiveTypingPage(pageName); // يرسل مثلاً 'user' للأب 🗼
    }

    // دالة تشتغل عند الخروج من الحقل لتصفير الحالة
    const handleInputBlur = () => {
        setActiveTypingPage(null); // يوقف الإشارة 🛑
    }
  return (
    
    <div className="container mt-4">
 <form>
  <div className="mb-3">
    <label for="exampleInputEmail1" className="form-label">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={handleInputChange}
                        onBlur={handleInputBlur} />
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3">
    <label for="exampleInputPassword1" className="form-label">Password</label>
    <input type="password" className="form-control" id="exampleInputPassword1" onChange={handleInputChange}
                        onBlur={handleInputBlur} />
  </div>
  <div className="mb-3 form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
    <label className="form-check-label" for="exampleCheck1">Check me out</label>
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
    </div>
   
    
    
  )
}
