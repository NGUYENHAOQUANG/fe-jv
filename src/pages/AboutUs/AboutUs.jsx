import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import ContentTitle from "./components/ContentTitle/ContentTitle";
import TimeLine from "./components/TimeLine/TimeLine ";
import Slider from "./components/Slider/Slider";
import styles from "./styles.module.scss";
import feature1 from "@assets/images/feature_icon1.webp";
import feature2 from "@assets/images/feature_icon2.webp";
import feature3 from "@assets/images/feature_icon3.webp";
import feature4 from "@assets/images/feature_icon4.webp";
import Feature from "./components/Feature/Feature";

function AboutUs() {
  const { bannerAboutUs, featureContainer } = styles;
  return (
    <>
      <Header />
      <ContentTitle />
      <TimeLine />
      <Slider />
      <div className={bannerAboutUs}></div>
      <div className={featureContainer}>
        <Feature
          image={feature1}
          title="Biodegradable Packaging"
          desc="It is long establish fact that reader will be distract the readable content looking at its layout."
        />
        <Feature
          image={feature2}
          title="Biodegradable Packaging"
          desc="It is long establish fact that reader will be distract the readable content looking at its layout."
        />
        <Feature
          image={feature3}
          title="Biodegradable Packaging"
          desc="It is long establish fact that reader will be distract the readable content looking at its layout."
        />
        <Feature
          image={feature4}
          title="Biodegradable Packaging"
          desc="It is long establish fact that reader will be distract the readable content looking at its layout."
        />
      </div>
      <Footer />
    </>
  );
}

export default AboutUs;
