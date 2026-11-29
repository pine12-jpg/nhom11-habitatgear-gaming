import { useAuth } from "../context/AuthContext";

/** Cảnh báo khách đã từng không nhận hàng 1 lần: lần sau không nhận nữa sẽ bị khóa tài khoản */
export default function RefuseWarning() {
  const { user } = useAuth();
  if (!user || user.role === "admin" || !(user.refusedCount >= 1)) return null;
  return (
    <div className="refuse-warning" role="alert">
      ⚠️ <strong>Cảnh báo:</strong> đơn hàng {user.lastRefusedOrder ? <strong>{user.lastRefusedOrder}</strong> : "gần đây"} của bạn đã không được nhận (bạn đã không nhận hàng <strong>{user.refusedCount} lần</strong>).
      Nếu <strong>không nhận hàng quá 3 lần</strong>, tài khoản của bạn sẽ bị khóa. Hãy chắc chắn nhận hàng khi đặt đơn.
    </div>
  );
}
