import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

const EachResolve = ({task,resolved,SetResolved}) => {
  const handleResolved =()=>{
    const remainingResolved = resolved.filter(complete=>complete.id!==task.id);
    SetResolved([...remainingResolved]);
  }
    return (
         <div>

         <div className="card bg-[#E0E7FF] card-md shadow-sm mt-5">
          <div className="card-body">
            <h2 className="text-xl font-bold">{task.title}</h2>
            <div className='flex justify-between font-bold'>
              <p><FontAwesomeIcon icon={faCheck} style={{ color: "#26a635" }} />Completed</p>
              <button onClick={handleResolved} className='btn'>Remove</button>
            </div>

          </div>
        </div>
      </div>
    );
};

export default EachResolve;