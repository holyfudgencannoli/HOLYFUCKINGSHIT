import { useMemo, useState } from "react";
import { FormStateContext } from "./FormContext";
import { FormState } from "./FormState";

export function FormStateProvider({ children }) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [subcategory, setSubcategory] = useState('');
    
    const [image, setImage] = useState(null);
    const [contentType, setContentType] = useState("");

    const value: FormState = useMemo(() => ({
        name, setName,
        category, setCategory,
        subcategory, setSubcategory,
        image, setImage,
        contentType, setContentType,
    }), [
        name,
        category,
        subcategory,
        image,
        contentType,
    ]);


    return (
        <FormStateContext.Provider value={value}>
            {children}
        </FormStateContext.Provider>
    );
}
