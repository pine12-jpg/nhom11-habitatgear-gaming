/** Bảng cảnh báo hiện ra sau khi khách tự hủy đơn hàng (đủ số lần tối đa thì tài khoản bị khóa tự động) */
export default function CancelWarningModal({ info, orderCode, onClose }) {
  const left = info.max - info.count;
  return (
    <div className="modal-overlay" style={{ zIndex: 1000, alignItems: "center" }} role="alertdialog" aria-modal="true">
      <div className="modal-box" style={{ maxWidth: 440, textAlign: "center" }}>
        <div style={{ fontSize: 44 }}>⚠️</div>
        <h3 style={{ fontSize: 20, margin: "6px 0 10px" }}>Cảnh báo lần thứ {info.count}/{info.max}</h3>
        <p>Bạn vừa hủy đơn hàng {orderCode ? <b>{orderCode}</b> : "này"}.</p>
        <p style={{ background: "#fff4e0", border: "1px solid #f0a020", borderRadius: 8, padding: "8px 12px", margin: "10px 0", color: "#7a4a05" }}>
          Nếu hủy đủ <b>{info.max} đơn hàng</b>, tài khoản của bạn sẽ <b>bị khóa tự động</b>. Bạn còn <b>{left} lần</b> trước khi bị khóa.
        </p>
        <button className="btn btn-primary" onClick={onClose}>Tôi đã hiểu</button>
      </div>
    </div>
  );
}
