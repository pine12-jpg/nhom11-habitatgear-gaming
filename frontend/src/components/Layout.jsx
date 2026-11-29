import Header from "./Header";
import Footer from "./Footer";
import CompareBar from "./CompareBar";
import FabMenu from "./FabMenu";
import ChatBot from "./ChatBot";
import RefuseWarning from "./RefuseWarning";

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <RefuseWarning />
      <main>{children}</main>
      <Footer />
      <CompareBar />
      <FabMenu />
      <ChatBot />
    </>
  );
}
