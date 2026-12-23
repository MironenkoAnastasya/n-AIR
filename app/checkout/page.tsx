import CheckoutView from '@/components/checkout/checkout-view';
import { api } from '@/lib/api';


const CheckoutPage = async () => {
    const pickupPoints = await api.getPickupPoints();

    
    return (
        <div>
            <h1>Оформлення замовлення</h1>
            <CheckoutView pickupPoints={pickupPoints} />
        </div>
    );
}

export default CheckoutPage;
