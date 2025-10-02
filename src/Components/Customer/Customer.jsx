import React from "react";
import calender from '/calender.png'
import { toast } from "react-toastify";
const Customer = ({customer,ticket,setTicket,selectedIds,setSelectedIds}) => {

      const selectCard =()=>{
        if(selectedIds.includes(customer.id))
          {
            toast('Already selected');
            return;

          }
        setTicket([...ticket,customer]);
        toast(`${customer.customer} ticket is being selected`);
        customer.status = "In Progress";
        setSelectedIds([...selectedIds,customer.id])

      }

  return (
    <div>
      <div onClick={selectCard} disabled={selectedIds.includes(customer.id)} className=" h-[220px] md:h-[180px] card bg-base-100 card-md shadow-sm mt-5">
        <div className="card-body">
          <div className="justify-between card-actions">
            <h2 className="card-title">{customer.title}</h2>
            <button className={`px-5 py-2 ${customer.status==="In Progress"?'bg-[#F8F3B9]':'bg-[#B9F8CF]'} rounded-3xl`}><span className={`w-[13px] h-[13px]  rounded-full inline-block ${customer.status==="In Progress"?'bg-[#FEBB0C]':'bg-[#0B5E06]'}`}></span> {customer.status}</button>
          </div>

          <p className="text-gray-600">
            {customer.description}
          </p>
          <div className="justify-between card-actions">
            <div className="flex gap-x-2">
                <p className="text-gray-400">{customer.id}</p>
                <p className={`${customer.priority==="Medium"?'text-[#FEBB0C]': customer.priority==="Low"?'text-[#02A53B]':'text-red-600'}`}>{customer.priority} Priority</p>

            </div>
            <div className="flex gap-x-2">
                <p className="text-gray-400">{customer.customer}</p>
                <img src={calender} alt="" className="w-[24px] h-[24px]"/>
                <p className="text-gray-400">{customer.createdAt}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customer;
