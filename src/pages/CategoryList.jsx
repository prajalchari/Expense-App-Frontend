import { useSelector, useDispatch } from "react-redux";
import {useEffect} from 'react';
import { removeCategories, assignEditId, resetEditId } from "../slices/categorySlice";

export default function CategoryList(){
    const { data, errors,editId } = useSelector((state) => {
    return state.category;
  });
  const dispatch = useDispatch();
  //-------------------------------------------------------------------
  const handleRemove = (id) => {
    const confirm = window.confirm("Are you sure?");
    if (confirm) {
      dispatch(removeCategories(id));
    }
  };

  useEffect(()=>{
   return ()=>{
    // assignEditId(null)
    dispatch(resetEditId());
    
   }

  },[])

  const handleCancel = () => {
    dispatch(resetEditId());
  }
    return <div>
        <h2>Category List</h2>
        {errors && <p>{errors}</p>}
      <ul>
        {data.map((ele) => {
          return (
            <li key={ele._id}>
              {ele.name}
              <button
                onClick={() => {
                  dispatch(assignEditId(ele._id));
                }}
              >
                Edit
              </button>
              <button
                onClick={() => {
                  handleRemove(ele._id);
                }}
              >
                remove
              </button>
              {ele._id == editId && <button onClick={handleCancel}>cancel</button>}

            </li>
          );
        })}
      </ul>
    </div>
}