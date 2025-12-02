import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addExpense } from "../slices/expenseSlice";

export default function ExpenseForm() {
   
const { data } = useSelector((state) => {
    return state.category;
  });  
  
  const dispatch = useDispatch();
  
    const [form,setForm] = useState({
        title:'',
        expenseDate:'',
        amount:'',
        category:'',
        description:''
    });

    const handleChange = (e)=>{
       setForm({...form , [e.target.name]:e.target.value});
    }

  const handleSubmit = (e)=>{
       e.preventDefault();
       console.log("form data here: ",form);
       dispatch(addExpense({form,resetForm}))
       
  }

  const resetForm = ()=>{
    setForm({
        title:'',
        expenseDate:'',
        amount:'',
        category:'',
        description:''
    });
  }

  return (
    <div>
      <h2>Add Expense</h2>
      <form onSubmit={handleSubmit}>
       
       <div>
        <input type="text" name="title" value={form.title} placeholder="Enter Title" onChange={handleChange} />
       </div>
 
        <div>
        <input type="date" name="expenseDate" value={form.expenseDate} placeholder="Enter Date" onChange={handleChange} />
       </div>
       
       <div>
        <input type="number" name="amount" value={form.amount} placeholder="Enter amount" onChange={handleChange} />
       </div>

        <div>
        <input type="text" name="description" value={form.description} placeholder="Enter description" onChange={handleChange} />
       </div>
       
       <div>
        <select name="category" value={form.category} onChange={handleChange}>
            <option value="">Select Category</option>
            {
               data.map((ele)=>{
               return <option key={ele._id} value={ele._id}>{ele.name}</option>
               })
            }
        </select>
        
        
       </div>
       <input type="submit" />
      </form>
    </div>
  );
}