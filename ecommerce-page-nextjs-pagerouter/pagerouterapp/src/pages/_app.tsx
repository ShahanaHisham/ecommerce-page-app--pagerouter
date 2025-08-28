import "@/styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import type { AppProps } from "next/app";
import { CartProvider } from "../context/CartContext"; 
import Footer from "./Footer";
import Home from "./Home";
import "@fortawesome/fontawesome-svg-core/styles.css"; 
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <Home/>
      <Component {...pageProps} />
      <Footer/>
    </CartProvider>
  );
}
