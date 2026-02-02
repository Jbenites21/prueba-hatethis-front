import { useState } from 'react';

export default function Usuario() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    // PEGA AQUÍ TU URL DE RAILWAY (sin la barra al final)
    const API_URL = "https://prueba-hatethis-production.up.railway.app";

    const cargarUsuario = async () => {
        setLoading(true);
        try {
            // Llamamos al endpoint /usuarios que creamos en Python
            const response = await fetch(`${API_URL}/usuarios`);
            const jsonData = await response.json();
            setData(jsonData[0]); // Tomamos el primer usuario de la lista
        } catch (error) {
            console.error("Error conectando:", error);
            alert("Error conectando con el Backend. ¿Activaste CORS?");
        }
        setLoading(false);
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '300px' }}>
            <h3>Prueba de Conexión</h3>
            <p>Backend: FastAPI en Railway</p>

            {data ? (
                <div style={{ background: '#e0f7fa', padding: '10px', borderRadius: '5px' }}>
                    <p><strong>Nombre:</strong> {data.nombre}</p>
                    <p><strong>Email:</strong> {data.email}</p>
                </div>
            ) : (
                <p>No hay datos cargados aún.</p>
            )}

            <button
                onClick={cargarUsuario}
                disabled={loading}
                style={{ marginTop: '10px', padding: '8px 16px', cursor: 'pointer', background: '#0070f3', color: 'white', border: 'none', borderRadius: '4px' }}
            >
                {loading ? 'Cargando...' : 'Obtener Datos de la Nube'}
            </button>
        </div>
    );
}