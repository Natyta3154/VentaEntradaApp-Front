import React, { useEffect, useState, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import api from '../../../api/api';
import './Scanner.css';
import { CheckCircle, XCircle, User, Ticket, Calendar, ShieldCheck } from 'lucide-react';
import Button from '../../../components/UI/Button/Button';

interface ValidationDetails {
    usuario: string;
    email: string;
    tipo: string;
    evento: string;
}

interface ValidationResponse {
    status: 'verde' | 'rojo';
    mensaje: string;
    detalles?: ValidationDetails;
}

const Scanner = () => {
    const [scanResult, setScanResult] = useState<ValidationResponse | null>(null);
    const [isScanning, setIsScanning] = useState(true);
    const [lastScanTime, setLastScanTime] = useState(0);
    const scannerRef = useRef<Html5QrcodeScanner | null>(null);

    useEffect(() => {
        if (isScanning) {
            scannerRef.current = new Html5QrcodeScanner(
                "reader",
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0
                },
                false
            );

            scannerRef.current.render(onScanSuccess, onScanFailure);
        }

        return () => {
            if (scannerRef.current) {
                scannerRef.current.clear().catch(err => console.error("Error clearing scanner", err));
            }
        };
    }, [isScanning]);

    const onScanSuccess = async (decodedText: string) => {
        // Evitar escaneos múltiples del mismo código en segundos seguidos
        const now = Date.now();
        if (now - lastScanTime < 3000) return;

        setLastScanTime(now);
        setIsScanning(false); // Pausamos el scanner para mostrar resultado

        try {
            const response = await api.post('api/validar-ticket/', {
                codigo_seguridad: decodedText
            });
            setScanResult(response.data);
        } catch (err: any) {
            if (err.response?.data) {
                setScanResult(err.response.data);
            } else {
                setScanResult({
                    status: 'rojo',
                    mensaje: 'ERROR DE CONEXIÓN O CÓDIGO INVÁLIDO'
                });
            }
        }
    };

    const onScanFailure = (error: any) => {
        // No mostramos errores de "no se encontró QR" para no saturar la consola
    };

    const resetScanner = () => {
        setScanResult(null);
        setIsScanning(true);
    };

    return (
        <div className="scanner-page">
            <header className="scanner-header">
                <ShieldCheck size={32} className="admin-icon" />
                <h1>VALIDADOR DE <span>ACCESO</span></h1>
                <p>Personal de Puerta • Salsa Club</p>
            </header>

            <div className="scanner-container">
                {isScanning ? (
                    <div id="reader" className="qr-reader-window"></div>
                ) : (
                    <div className={`result-card ${scanResult?.status}`}>
                        <div className="result-icon">
                            {scanResult?.status === 'verde' ?
                                <CheckCircle size={80} color="#27ae60" /> :
                                <XCircle size={80} color="#ff4757" />
                            }
                        </div>

                        <h2 className="result-msg">{scanResult?.mensaje}</h2>

                        {scanResult?.detalles && (
                            <div className="ticket-info-box">
                                <div className="info-item">
                                    <User size={18} />
                                    <div>
                                        <label>CLIENTE</label>
                                        <p>{scanResult.detalles.usuario}</p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <Ticket size={18} />
                                    <div>
                                        <label>ENTRADA</label>
                                        <p>{scanResult.detalles.tipo}</p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <Calendar size={18} />
                                    <div>
                                        <label>EVENTO</label>
                                        <p>{scanResult.detalles.evento}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="result-actions">
                            <Button variant="accent" fullWidth onClick={resetScanner}>
                                ESCANEAR SIGUIENTE
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            <footer className="scanner-footer">
                <div className="system-status">
                    <span className="dot"></span> SISTEMA EN LÍNEA
                </div>
            </footer>
        </div>
    );
};

export default Scanner;
