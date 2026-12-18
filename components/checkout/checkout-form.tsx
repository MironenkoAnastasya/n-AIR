import React, { FormEvent, ReactNode, startTransition, useActionState, useEffect, useState } from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { CheckoutFieldErrors, CheckoutState, checkoutValidationSchema, PaymentMethodValue, readCheckoutForm, toFieldErrors } from '@/lib/validation/checkout';
import { Button } from '../ui/button';
import { CartLine, PickupPoint } from '@/types';
import { placeOrder } from '@/app/checkout/actions';


const initialState: CheckoutState = { status: "idle" };

type Props = {
  lines: CartLine[];
  pickupPoints: PickupPoint[];
  onSuccess: (orderId: string) => void;
};

const CheckoutForm = ({ lines, pickupPoints, onSuccess }: Props) => {

    const [state, formAction, pending] = useActionState(placeOrder, initialState);
  const [clientErrors, setClientErrors] = useState<CheckoutFieldErrors | null>(null);

  // Керовані поля: від них залежить, що показувати у формі
  const [pickupPointId, setPickupPointId] = useState(pickupPoints[0]?.id ?? "");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodValue>("card");

  const selectedPoint = pickupPoints.find((p) => p.id === pickupPointId);

  // Успіх → повідомляємо батьківський компонент (він очистить кошик і перейде на сторінку замовлення)
  useEffect(() => {
    if (state.status === "success") onSuccess(state.orderId);
  }, [state, onSuccess]);

  // Відправляємо форму самі, а не через <form action>.
  // Причина: після <form action> React 19 очищає форму, і після помилки сервера
  // покупцю довелося б знову обирати пункт видачі й оплату.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // 1. Перевірка в браузері: помилки видно одразу, без запиту на сервер
    const result = checkoutValidationSchema.safeParse(readCheckoutForm(formData));
    if (!result.success) {
      setClientErrors(toFieldErrors(result.error));
      return;
    }
    setClientErrors(null);

    // 2. Викликаємо Server Action. startTransition обов'язковий, інакше pending не працюватиме
    startTransition(() => formAction(formData));
  }

  // Показуємо помилки з браузера, а якщо їх немає — з сервера
  const errors: CheckoutFieldErrors =
    clientErrors ?? (state.status === "error" ? (state.fieldErrors ?? {}) : {});

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <input type="hidden" name="cart" value={JSON.stringify(lines)} />
            <Section title="Контактна інформація">
                <Field id="name" label="Ім'я" error={errors.name}>
                    <Input type="text" id="name" name="name" required placeholder="Введіть ваше ім'я" />
                </Field>
                 <Field id="phone" label="Телефон" error={errors.phone}>
                    <Input type="tel" id="phone" name="phone" required placeholder="Введіть ваш телефон" />
                </Field>
                 <Field id="email" label="Email" error={errors.email}>
                    <Input type="email" id="email" name="email" required placeholder="Введіть ваш email" />
                </Field>
            </Section>

            <Section title="Отримання замовлення">
                <Field id="pickupPointId" label="Пункт видачі" error={errors.pickupPointId}>
                    <Select name="pickupPointId" required value={pickupPointId} onValueChange={setPickupPointId}>
                        <SelectTrigger className="w-full h-10 px-3 rounded border border-gray-300 text-left">
                            <SelectValue placeholder="Оберіть пункт видачі" />
                        </SelectTrigger>
                        <SelectContent className="w-full rounded border border-gray-300 bg-white">
                            {pickupPoints.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.address}
                </SelectItem>
              ))}
                            </SelectContent>   
                    </Select>
                
                </Field>
                {selectedPoint && (
                    <div className="text-sm text-gray-600">
                        <p>Графік роботи: {selectedPoint.schedule}</p>
                        <a href={selectedPoint.mapUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                            Переглянути на мапі
                        </a>
                    </div>
                )}
            </Section>
            <Section title="Оплата">
                <RadioGroup name="paymentMethod" className="flex flex-col gap-2" value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as PaymentMethodValue)}>
                    <PaymentOption  icon="💳" value="card" label="Банківська картка" >
                        VISA
                    </PaymentOption>
                    <PaymentOption icon="📱" value="google_pay" label="Банківська картка" >
                        Google Pay
                    </PaymentOption>
                    <PaymentOption icon="🍎" value="apple_pay" label="Банківська картка" >
                        Apple Pay
                    </PaymentOption>
                </RadioGroup>
            </Section>
            <Button type="submit" className="w-full h-10 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                Оформити замовлення
            </Button>
        </form>
    );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border bg-card shadow-sm">
      <h2 className="border-b px-5 py-4 text-xl font-semibold">{title}</h2>
      <div className="space-y-4 p-5">{children}</div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string[];
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-sm text-destructive">{error[0]}</p>}
    </div>
  );
}


function PaymentOption({
  value,
  icon,
  label,
  children,
}: {
  value: PaymentMethodValue;
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  const id = `payment-${value}`;
  return (
    <Label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 font-normal transition hover:border-primary/50 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5"
    >
      <RadioGroupItem value={value} id={id} />
      <span className="text-muted-foreground">{icon}</span>
      <span className="flex-1">{label}</span>
      {children}
    </Label>
  );
}
 

export default CheckoutForm;
