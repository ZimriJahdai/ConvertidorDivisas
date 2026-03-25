import "./convertidor.css"
 
import { useState } from "react"
import axios from "axios"
 
export const Convertidor = () => {
    const [formData, setFormData] = useState({
        from: '',
        to: '',
        amount: ''
    });
 
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
 
    const currencyCode = ['GTQ', 'USD', 'EUR', 'MXN', 'CAD', 'HNL']
 
 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };
 
    const handleSubmit = async (e) => {
        e.preventDefault();
 
        try {
            const response = await axios.post("http://localhost:3000/api/v1/convert", formData);
           
            setResult(response?.data);
            setError('');
        } catch (err) {
            setError('Error al convertir la moneda.', err?.response ? err?.response.data : err?.message);
        }
    };
 
  return (
    <div>
        <section className="converter">
            <form onSubmit={handleSubmit}>
                <select name="from" value={formData.from} onChange={handleChange} className="input">
                    <option value="">Moneda de origen</option>
                    {currencyCode.map((code) => (
                        <option key={code} value={code}>
                            {code}</option>
                    ))}
                </select>
 
                <select name="to" value={formData.to} onChange={handleChange} className="input">
                    <option value="">Moneda de destino</option>
                    {currencyCode.map((code) => (
                        <option key={code} value={code}>
                            {code}</option>
                    ))}
                </select>
                <input name="amount" value={formData.amount} onChange={handleChange}
                    placeholder="Cantidad a convertir" type="number" className="input" />
                <button type="submit" className="submit-btn">
                    Convertir
                </button>
            </form>
            {
                result && (
                    <div className="result">
                        <p>TOTAL de la CONVERSION: {result.conversionAmount} {result.target}</p>
                        <p>Tipo de cambio: {result.convertionRate}</p>
                    </div>
                )}
                {error && <p className="error">Error: {error}</p>}
        </section>

        <footer>Zimri López - 2023241 </footer>
    </div>
  )
}