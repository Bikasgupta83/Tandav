import FormPage from "../../../components/BusinessDashboard/FormPage";
const fields = [{"name": "name", "label": "Product name", "type": "text", "required": true, "placeholder": "Enter product name"}, {"name": "sku", "label": "SKU", "type": "text", "required": false, "placeholder": "Enter sku"}, {"name": "price", "label": "Price (INR)", "type": "number", "required": true, "placeholder": "Enter price (inr)"}, {"name": "stock", "label": "Stock quantity", "type": "number", "required": false, "placeholder": "Enter stock quantity"}, {"name": "description", "label": "Description", "type": "textarea", "required": false, "placeholder": "Enter description"}];
export default function EditProduct() {
  return <FormPage title="Edit Product" description="Update product information." fields={fields} submitLabel="Save changes" backTo="/dashboard/products" onSubmit={values => console.log("Edit Product demo submission:", values)} />;
}
