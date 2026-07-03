import { useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


function ReceiptScanner() {
   
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [ocrText, setOcrText] = useState("");
  const [title, setTitle] = useState("");
const [amount, setAmount] = useState("");
const [type, setType] = useState("expense");
 const navigate = useNavigate();
 const [loading, setLoading] = useState(false);

  const uploadReceipt = async () => {
    if (!file) {
      alert("Select a receipt first");
      return;
    }

    const formData = new FormData();
    formData.append("receipt", file);

    try {
        setLoading(true);
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/receipt/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setOcrText(res.data.extractedText);

setTitle(res.data.title);

setAmount(res.data.amount);
setLoading(false);

      console.log(res.data);
      

      toast.success("Receipt Uploaded 📄");
    } catch (error) {
        setLoading(false);
      console.log(error);
      toast.error("Upload Failed");
    }
  };

  const saveTransaction = async () => {

try{

const token = localStorage.getItem("token");

await API.post(

"/transactions",

{

title,

amount,

type,

},

{

headers:{

Authorization:`Bearer ${token}`

}

}

);

toast.success("Transaction Added 💰");

setTitle("");
setAmount("");
setType("expense");
setOcrText("");
setPreview("");
setFile(null);

navigate("/transactions");

}catch(error){

console.log(error);

toast.error("Failed to add transaction");

}

};

  return (
     <div className="flex min-h-screen bg-slate-100">

    <Sidebar />

    <div className="flex-1 overflow-y-auto">

      <div className="p-8">

        <h1 className="text-4xl font-bold mb-8">
          📄 AI Receipt Scanner
        </h1>

        <div className="bg-white rounded-xl shadow p-8 max-w-xl">

          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              setFile(e.target.files[0]);
              setPreview(
                URL.createObjectURL(e.target.files[0])
              );
            }}
          />

          {preview && (

            <img
              src={preview}
              alt="receipt"
              className="mt-6 rounded-lg w-full"
            />

          )}

          <button
  onClick={uploadReceipt}
  disabled={loading}
  className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl disabled:bg-gray-400"
>
  {loading ? "Processing Receipt..." : "Upload Receipt"}
</button>

          {ocrText && (
  <div className="mt-6 bg-white border rounded-lg p-4">
    <h2 className="text-xl font-bold mb-2">
      📄 Extracted Text
    </h2>

    <pre className="whitespace-pre-wrap">
      {ocrText}
    </pre>
  </div>
)}
    <div className="mt-8 bg-white p-6 rounded-xl shadow">

<h2 className="text-2xl font-bold mb-6">
Detected Transaction
</h2>

<input
className="border p-3 w-full mb-4 rounded"
value={title}
onChange={(e)=>setTitle(e.target.value)}
placeholder="Title"
/>

<input
className="border p-3 w-full mb-4 rounded"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
placeholder="Amount"
/>

<select
className="border p-3 w-full rounded"
value={type}
onChange={(e)=>setType(e.target.value)}
>

<option value="expense">
Expense
</option>

<option value="income">
Income
</option>

</select>

</div>
<button

onClick={saveTransaction}

className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl"

>

Save Transaction

</button>

        </div>

      </div>
      </div>

    </div>
  );
}

export default ReceiptScanner;