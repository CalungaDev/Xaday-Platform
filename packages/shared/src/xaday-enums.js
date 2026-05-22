"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRole = exports.PickupStatus = exports.PaymentConfirmationSource = exports.PaymentStatus = exports.OrderStatus = exports.BatchStatus = void 0;
var BatchStatus;
(function (BatchStatus) {
    BatchStatus["DRAFT"] = "DRAFT";
    BatchStatus["OPEN"] = "OPEN";
    BatchStatus["THRESHOLD_REACHED"] = "THRESHOLD_REACHED";
    BatchStatus["LOCKED"] = "LOCKED";
    BatchStatus["SUPPLIER_CONFIRMATION_PENDING"] = "SUPPLIER_CONFIRMATION_PENDING";
    BatchStatus["SUPPLIER_CONFIRMED"] = "SUPPLIER_CONFIRMED";
    BatchStatus["FULFILLMENT"] = "FULFILLMENT";
    BatchStatus["READY_FOR_PICKUP"] = "READY_FOR_PICKUP";
    BatchStatus["COMPLETED"] = "COMPLETED";
    BatchStatus["EXPIRED"] = "EXPIRED";
    BatchStatus["FAILED"] = "FAILED";
    BatchStatus["REFUND_PENDING"] = "REFUND_PENDING";
    BatchStatus["REFUNDED"] = "REFUNDED";
    BatchStatus["CANCELLED"] = "CANCELLED";
})(BatchStatus || (exports.BatchStatus = BatchStatus = {}));
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["CREATED"] = "CREATED";
    OrderStatus["AWAITING_PAYMENT"] = "AWAITING_PAYMENT";
    OrderStatus["PROOF_SUBMITTED"] = "PROOF_SUBMITTED";
    OrderStatus["PAID"] = "PAID";
    OrderStatus["ALLOCATED_TO_BATCH"] = "ALLOCATED_TO_BATCH";
    OrderStatus["FULFILLMENT_PENDING"] = "FULFILLMENT_PENDING";
    OrderStatus["READY_FOR_PICKUP"] = "READY_FOR_PICKUP";
    OrderStatus["PICKED_UP"] = "PICKED_UP";
    OrderStatus["COMPLETED"] = "COMPLETED";
    OrderStatus["CANCELLED"] = "CANCELLED";
    OrderStatus["REFUND_PENDING"] = "REFUND_PENDING";
    OrderStatus["REFUNDED"] = "REFUNDED";
    OrderStatus["DISPUTED"] = "DISPUTED";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["CREATED"] = "CREATED";
    PaymentStatus["AWAITING_CUSTOMER_PAYMENT"] = "AWAITING_CUSTOMER_PAYMENT";
    PaymentStatus["PROOF_SUBMITTED"] = "PROOF_SUBMITTED";
    PaymentStatus["UNDER_REVIEW"] = "UNDER_REVIEW";
    PaymentStatus["CONFIRMED"] = "CONFIRMED";
    PaymentStatus["REJECTED"] = "REJECTED";
    PaymentStatus["EXPIRED"] = "EXPIRED";
    PaymentStatus["CANCELLED"] = "CANCELLED";
    PaymentStatus["REFUND_PENDING"] = "REFUND_PENDING";
    PaymentStatus["REFUNDED"] = "REFUNDED";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var PaymentConfirmationSource;
(function (PaymentConfirmationSource) {
    PaymentConfirmationSource["MANUAL_REVIEW"] = "MANUAL_REVIEW";
    PaymentConfirmationSource["GATEWAY_WEBHOOK"] = "GATEWAY_WEBHOOK";
    PaymentConfirmationSource["BANK_FILE_IMPORT"] = "BANK_FILE_IMPORT";
    PaymentConfirmationSource["INTERNAL_WALLET"] = "INTERNAL_WALLET";
})(PaymentConfirmationSource || (exports.PaymentConfirmationSource = PaymentConfirmationSource = {}));
var PickupStatus;
(function (PickupStatus) {
    PickupStatus["PENDING"] = "PENDING";
    PickupStatus["QR_GENERATED"] = "QR_GENERATED";
    PickupStatus["READY"] = "READY";
    PickupStatus["SCANNED"] = "SCANNED";
    PickupStatus["COMPLETED"] = "COMPLETED";
    PickupStatus["EXPIRED"] = "EXPIRED";
    PickupStatus["INVALID_QR"] = "INVALID_QR";
    PickupStatus["ALREADY_USED"] = "ALREADY_USED";
    PickupStatus["DISPUTED"] = "DISPUTED";
})(PickupStatus || (exports.PickupStatus = PickupStatus = {}));
var UserRole;
(function (UserRole) {
    UserRole["GUEST"] = "GUEST";
    UserRole["CUSTOMER"] = "CUSTOMER";
    UserRole["HUB_HOST"] = "HUB_HOST";
    UserRole["COMMUNITY_PROMOTER"] = "COMMUNITY_PROMOTER";
    UserRole["OPERATOR"] = "OPERATOR";
    UserRole["ADMIN"] = "ADMIN";
})(UserRole || (exports.UserRole = UserRole = {}));
//# sourceMappingURL=xaday-enums.js.map