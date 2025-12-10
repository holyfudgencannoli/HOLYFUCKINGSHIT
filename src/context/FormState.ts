
export interface FormState {
        name: string, 
        setName: React.Dispatch<React.SetStateAction<string>>,
        category: string, 
        setCategory: React.Dispatch<React.SetStateAction<string>>,
        subcategory: string, 
        setSubcategory: React.Dispatch<React.SetStateAction<string>>,
        image: string, 
        setImage: React.Dispatch<React.SetStateAction<string>>,
        contentType: string,
        setContentType: React.Dispatch<React.SetStateAction<string>>,
}