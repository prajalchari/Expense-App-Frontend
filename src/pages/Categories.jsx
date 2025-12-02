import { useSelector, useDispatch } from "react-redux";
import CategoriesForm from "./CategoriesForm";
import CategoryList from "./CategoryList";

//--------------------------------------------------------------------
export default function Categories() {
const { data } = useSelector((state) => {
    return state.category;
  });  

  //----------------------------------------------------------------------
  return (
    <div>
      <h3>Categories-{data.length}</h3>
      <CategoriesForm />
      <CategoryList/>
      
    </div>
  );
}
