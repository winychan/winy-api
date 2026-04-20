export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    data: [
      {
        id: "ORD-1",
        label: "Order Winy",
        amount: 10000,
        ts: Date.now()
      }
    ]
  })
}
