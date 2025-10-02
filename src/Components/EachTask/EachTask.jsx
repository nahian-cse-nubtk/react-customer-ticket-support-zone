import React from 'react';
import { toast } from 'react-toastify';

const EachTask = ({eachTicket,resolved,SetResolved,ticket,setTicket,allTicket,setAllTicket}) => {

    const handleResolved =()=>{
        toast(`${eachTicket.title} is resolved`);
        const remainingTask = ticket.filter(task=> task.id!==eachTicket.id);
        const remainingCustomerTicketIssue = allTicket.filter(issue=>issue.id!==eachTicket.id);

        SetResolved([...resolved,eachTicket]);
        setTicket([...remainingTask])
        setAllTicket([...remainingCustomerTicketIssue])
    }
    return (

        <div>

        <div className="card bg-base-100 card-md shadow-sm mt-5">
          <div className="card-body">
            <h2 className="card-title">{eachTicket.title}</h2>
            <div className="card-actions">
              <button onClick={handleResolved} className="w-full p-2 text-white text-xl bg-green-700 rounded-md">Complete</button>
            </div>
          </div>
        </div>
      </div>


    );
};

export default EachTask;