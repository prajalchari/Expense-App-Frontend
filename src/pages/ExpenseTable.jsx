import { useSelector } from "react-redux"

export default function ExpenseTable(){
    const {data} = useSelector((state)=>{
        return state.expense;
    })
    const categoryData = useSelector((state)=>{
        return state.category.data;
    })
 return <div>
    <table border={1}>
        <thead>
            <tr>
                <th>#</th>
                <th>Title</th>
                <th>Date </th>
                <th>Amount</th>
                <th>Category</th>
                <th>Description</th>
            </tr>
        </thead>
        <tbody>
            {
              data.map((exp,i)=>{
                return(
                    <tr key={i}>
                        <td>{i+1}</td>
                        <td>{exp.title}</td>
                        <td>{(new Date(exp.expenseDate)).toDateString()}</td>
                        <td>{exp.amount}</td>
                        <td>{categoryData.find(cat=>cat._id == exp.category)?.name}</td>
                        <td>{exp.description}</td>

                    </tr>
                )
              })
            }
        </tbody>
    </table>
 </div>
}