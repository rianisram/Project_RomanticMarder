"use client";

import { useState } from "react";

export default function OrderStatusForm({ order }: { order: any }) {
    const [paymentStatus, setPaymentStatus] = useState(order.paymentStatus);
    const [shippingStatus, setShippingStatus] = useState(order.shippingStatus);
    const [trackingNumber, setTrackingNumber] = useState(order.trackingNumber || "");
    const [loading, setLoading] = useState(false);

    async function updateStatus() {
        const res = await fetch(`/api/admin/orders/${order.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                paymentStatus,
                shippingStatus,
                trackingNumber,
            }),
        });

        if (res.ok) {
            alert("Status order berhasil diupdate");
            window.location.reload();
        } else {
            alert("Gagal update status order");
        }
    };

    return (
        <div className="border p-4 rounded space-y-3">
            <h2 className="font-semibold">Update Status Order</h2>

            <div>
                <label>Payment Status</label>
                <select
                    value={paymentStatus}
                    onChange={(e) => setPaymentStatus(e.target.value)}
                    className="border w-full p-2"
                >
                    <option value="PENDING">PENDING</option>
                    <option value="PAID">PAID</option>
                    <option value="FAILED">FAILED</option>
                    <option value="REFUNDED">REFUNDED</option>
                </select>
            </div>

            <div>
                <label>Shipping Status</label>
                <select
                    value={shippingStatus}
                    onChange={(e) => setShippingStatus(e.target.value)}
                    className="border w-full p-2"
                >
                    <option value="PENDING">PENDING</option>
                    <option value="PACKING">PACKING</option>
                    <option value="SHIPPED">SHIPPED</option>
                    <option value="DELIVERED">DELIVERED</option>
                    <option value="CANCELLED">CANCELLED</option>
                </select>
            </div>

            <div>
                <label>No Resi</label>
                <input
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="border w-full p-2"
                />
            </div>

            <button
                onClick={updateStatus}
                disabled={loading}
                className="bg-black text-white px-4 py-2 rounded"
            >
                {loading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
        </div>
    );
}
