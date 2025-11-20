import {createFormFactory, useForm} from "@tanstack/react-form"
export const formFactory = createFormFactory()
  const AddProductForm = () => {
  const form = useForm({
    defaultValues:{
      pName:"",
      category:"",
      stock:""
    }
    

  })
  return<>
  <form action="">
    <form.Field name="pName">{(field)=>(<>
    <label >Prduct Name</label>
    <input type="text" value={field.state.value}  onChange={(e)=>field.handleChange(e.target.value)}/>
    </>)}</form.Field>
  </form>


  </>
}

export default AddProductForm