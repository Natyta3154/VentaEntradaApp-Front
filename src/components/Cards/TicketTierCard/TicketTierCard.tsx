import React, { memo } from 'react';
import { Ticket } from 'lucide-react';
import Button from '../../UI/Button/Button';
import './TicketTierCard.css';

interface TicketTier {
    id: number;
    nombre: string;
    precio: number;
    stock_disponible: number;
    orden: number;
}

interface TicketTierCardProps {
    tier: TicketTier;
    isProcessing: boolean;
    isActive: boolean;
    onBuy: (tierId: number) => void;
}

const TicketTierCard: React.FC<TicketTierCardProps> = memo(({ tier, isProcessing, isActive, onBuy }) => {
    const isSoldOut = tier.stock_disponible === 0;
    const isLowStock = tier.stock_disponible > 0 && tier.stock_disponible <= 15;

    return (
        <div className={`ticket-tier-card ${isSoldOut ? 'is-sold-out' : ''} ${isActive ? 'is-active' : ''}`}>
            {isActive && <div className="active-badge">FASE ACTUAL</div>}

            <div className="tier-header">
                <span className="tier-label">
                    {isSoldOut ? 'Fase Finalizada' : isActive ? '¡Consíguela ahora!' : 'Próxima Fase'}
                </span>
                <h2 className="tier-title">{tier.nombre}</h2>
            </div>

            <div className="tier-body">
                <div className="tier-price">
                    <span className="currency">$</span>
                    <span className="amount">{tier.precio}</span>
                </div>

                {isSoldOut ? (
                    <div className="sold-out-badge">AGOTADAS</div>
                ) : (
                    <div className={`stock-info ${isLowStock ? 'is-urgent' : ''}`}>
                        {isSoldOut ? 'FASE FINALIZADA' :
                            isLowStock ? `¡SÓLO QUEDAN ${tier.stock_disponible}!` :
                                `DISPONIBLES: ${tier.stock_disponible} ENTRADAS`}
                    </div>
                )}
            </div>

            <div className="tier-footer">
                <Button
                    variant={isActive ? "accent" : "buy"}
                    fullWidth
                    disabled={isSoldOut || isProcessing || (!isActive && !isSoldOut)}
                    onClick={() => onBuy(tier.id)}
                >
                    {isSoldOut ? 'AGOTADO' :
                        isProcessing ? 'CARGANDO...' :
                            isActive ? 'ADQUIRIR AHORA' : 'AÚN NO DISPONIBLE'}
                </Button>
            </div>

            {isSoldOut && <div className="overlay-sold-out"></div>}
            {!isActive && !isSoldOut && <div className="overlay-future"></div>}
        </div>
    );
});

export default TicketTierCard;
