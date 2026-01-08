import Header from "../components/Header";
import Features from "../components/Features";
import Operations from "../components/Operations";
import Slider from "../components/Slider";
import Modal from "../components/Modal";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Header />
      <Features />
      <Operations />
      <Slider />
     
    </>
  );
}
