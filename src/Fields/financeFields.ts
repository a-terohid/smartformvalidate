import { bankNameFieldSchema } from "./finance/bankName";
import { cardExpireFieldSchema } from "./finance/cardExpire";
import { cardNumberFieldSchema } from "./finance/cardNumber";
import { couponCodeFieldSchema } from "./finance/couponCode";
import { cryptoNetworkFieldSchema } from "./finance/cryptoNetwork";
import { cryptoWalletAddressFieldSchema } from "./finance/cryptoWalletAddress";
import { currencyFieldSchema } from "./finance/currency";
import { cvvFieldSchema } from "./finance/cvv";
import { depositAmountFieldSchema } from "./finance/depositAmount";
import { discountFieldSchema } from "./finance/discount";
import { ibanFieldSchema } from "./finance/iban";
import { orderIdFieldSchema } from "./finance/orderId";
import { paymentMethodFieldSchema } from "./finance/paymentMethod";
import { paymentStatusFieldSchema } from "./finance/paymentStatus";
import { refundAmountFieldSchema } from "./finance/refundAmount";
import { refundReasonFieldSchema } from "./finance/refundReason";
import { shippingCostFieldSchema } from "./finance/shippingCost";
import { subtotalFieldSchema } from "./finance/subtotal";
import { taxFieldSchema } from "./finance/tax";
import { totalFieldSchema } from "./finance/total";
import { transactionIdFieldSchema } from "./finance/transactionId";
import { withdrawalAmountFieldSchema } from "./finance/withdrawalAmount";

export const financeFields = {
    cardNumber: cardNumberFieldSchema ,
    cvv : cvvFieldSchema ,
    cardExpire: cardExpireFieldSchema,
    iban: ibanFieldSchema,
    bankName: bankNameFieldSchema ,
    transactionId: transactionIdFieldSchema ,
    orderId: orderIdFieldSchema ,
    couponCode: couponCodeFieldSchema ,
    discount: discountFieldSchema ,
    subtotal:  subtotalFieldSchema,
    tax: taxFieldSchema,
    shippingCost: shippingCostFieldSchema,
    total: totalFieldSchema ,
    currency: currencyFieldSchema,
    paymentMethod: paymentMethodFieldSchema,
    paymentStatus: paymentStatusFieldSchema ,
    refundReason: refundReasonFieldSchema ,
    refundAmount: refundAmountFieldSchema ,
    withdrawalAmount: withdrawalAmountFieldSchema ,
    depositAmount: depositAmountFieldSchema,
    cryptoWalletAddress: cryptoWalletAddressFieldSchema ,
    cryptoNetwork: cryptoNetworkFieldSchema,
}