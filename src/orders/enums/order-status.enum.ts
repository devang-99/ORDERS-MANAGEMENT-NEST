/* eslint-disable prettier/prettier */
export enum orderStatus {
    AWAITING_PAYMENT = "AWAITING_PAYMENT",
    AWAITING_SHIPMENT = "AWAITING_SHIPMENT",
    SHIPPED = "SHIPPED",
    IN_TRANSMIT = "IN_TRANSMIT",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED"
}