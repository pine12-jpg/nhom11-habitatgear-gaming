/** Bảng cảnh báo hiện GIỮA MÀN HÌNH khi khách bấm "Hủy đơn hàng": báo đây là lần hủy thứ mấy, đủ số lần tối đa thì tài khoản bị khóa tự động */
export default function CancelWarningModal({ count, max, orderCode, busy, onConfirm, onClose }) {
  const isLast = count >= max;
  const left = Math.max(0, max - count);
  return (
    <div className="modal-overlay" style={{ zIndex: 1000, alignItems: "center", padding: 16 }} role="alertdialog" aria-modal="true">
      <div className="modal-box" style={{ maxWidth: 440, textAlign: "center" }}>
        <div style={{ fontSize: 44 }}>{isLast ? "🔒" : "⚠️"}</div>
        <h3 style={{ fontSize: 20, margin: "6px 0 10px" }}>Cảnh báo lần thứ {count}/{max}</h3>
        <p>Bạn sắp hủy đơn hàng {orderCode ? <b>{orderCode}</b> : "này"}.</p>
        {isLast ? (
          <p style={{ background: "#fdeceb", border: "1px solid #f3a5a5", borderRadius: 8, padding: "8px 12px", margin: "10px 0", color: "#b80e1b" }}>
            Đây là lần hủy thứ <b>{max}</b>. Nếu tiếp tục, tài khoản của bạn sẽ <b>bị khóa tự động</b>.
          </p>
        ) : (
          <p style={{ background: "#fff4e0", border: "1px solid #f0a020", borderRadius: 8, padding: "8px 12px", margin: "10px 0", color: "#7a4a05" }}>
            Nếu hủy đủ <b>{max} đơn hàng</b>, tài khoản của bạn sẽ <b>bị khóa tự động</b>. Sau lần hủy này bạn còn <b>{left} lần</b>.
          </p>
        )}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 14 }}>
          <button className="btn btn-outline" onClick={onClose} disabled={busy}>Giữ đơn hàng</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={busy}>{busy ? "Đang hủy…" : "Vẫn hủy đơn"}</button>
        </div>
      </div>
    </div>
  );
}
