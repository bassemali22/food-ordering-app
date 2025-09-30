import { Routes } from "../constants/enums";
import MainHeading from "../main-heading";

async function About() {
  //   const locale = await getCurrentLocale();
  //   const { home } = await getTrans(locale);
  //   const { about } = home;
  return (
    <section className="section-gap" id={Routes.ABOUT}>
      <div className="container text-center">
        <MainHeading
          // subTitle={about.ourStory} title={about.aboutUs}
          subTitle="sadads"
          title="afdsmklaj"
        />
        <div className="text-accent max-w-md mx-auto mt-4 flex flex-col gap-4">
          {/* <p>{about.descriptions.one}</p>
          <p>{about.descriptions.two}</p>
          <p>{about.descriptions.three}</p> */}
          <p>adsasdasmd;</p>
        </div>
      </div>
    </section>
  );
}

export default About;
