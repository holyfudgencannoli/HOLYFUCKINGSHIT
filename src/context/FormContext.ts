import { createContext } from "react";
import { FormState } from "./FormState";


export const FormStateContext = createContext<FormState>({
    
    name: "", 
    setName: (name: string) => {},
    category: "", 
    setCategory: (category: string) => {},
    subcategory: "", 
    setSubcategory: (subcategory: string) => {},
    image: null, 
    setImage: () => {},
    contentType: "",
    setContentType: () => {},
    
});
