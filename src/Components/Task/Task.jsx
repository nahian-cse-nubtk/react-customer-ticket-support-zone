import React from "react";
import EachTask from "../EachTask/EachTask";
import EachResolve from "../EachResolve/EachResolve";

const Task = ({ticket,resolved,SetResolved,setTicket,allTicket,setAllTicket}) => {

  return (
    <div className="mt-5">
      <h1 className="text-3xl font-bold">Task Status</h1>
      <p className={`pt-2 py-10 text-gray-400 text-xl ${ticket.length !== 0?"hidden":""}`}>Select a ticket to add to Task Status</p>
      {
        ticket.map(eachTicket=><EachTask allTicket={allTicket} setAllTicket={setAllTicket} ticket={ticket} setTicket={setTicket} resolved={resolved} SetResolved ={SetResolved} eachTicket={eachTicket} ></EachTask>)
      }
      <h1 className="text-3xl font-bold mt-10">Resolved Task</h1>
      <p className={`pt-2 py-10 text-gray-400 text-xl ${resolved.length !== 0?"hidden":""}`}>No resolved tasks yet.</p>
      {
        resolved.map(task=><EachResolve resolved={resolved} SetResolved ={SetResolved} task={task}></EachResolve>)
      }

    </div>
  );
};

export default Task;
