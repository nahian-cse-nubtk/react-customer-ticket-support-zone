import React, { useState } from "react";
import "./Customers.css";
import Customer from "../Customer/Customer";


const Customers = ({allTicket,ticket,setTicket})=> {
  const allCustomerData = allTicket;
  const [selectedIds, setSelectedIds] = useState([])

  return (
    <div className="mt-5 ">
      <h1 className="text-4xl font-bold">Customer Tickets</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {allCustomerData.map((customer) => (
          <Customer selectedIds={selectedIds} setSelectedIds={setSelectedIds} ticket={ticket} setTicket={setTicket}
            customer={customer}
          ></Customer>
        ))}
      </div>
    </div>
  );
};

export default Customers;
