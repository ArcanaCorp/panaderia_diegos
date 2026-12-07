import ProtectedRoute from "@/components/layout/ProtectedRoute"
import DashboardShell from "@/components/layout/DashboardShell"

export const metadata = {
    title: 'Dashboard'
}

export default function DashboardLayout ({ children }) {

    return (
        <ProtectedRoute>
            <DashboardShell>
                <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '1rem', color: '#555' }}>
                    <h4>Estamos actualizando la plataforma</h4>
                    <p style={{fontSize: '.8rem'}}>Nos encontramos realizando actualizaciones y mejoras en la plataforma para ofrecerte una mejor experiencia. Estamos trabajando para tener todo listo lo antes posible. ¡Gracias por tu comprensión!</p>
                </div>
                {children}
            </DashboardShell>
        </ProtectedRoute>
    )
}

