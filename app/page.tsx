import Home from "@/components/Home";
import TextPressure from "@/components/TextPressure";
import TextType from "@/components/TextType";
import Contact from "@/Windows/Contact";
import Finder from "@/Windows/Finder";
import Imager from "@/Windows/Imager";
import Photos from "@/Windows/Photos";
import { ResumeDAWindow, ResumeWindow } from "@/Windows/Resume";
import Safari from "@/Windows/Safari";
import Terminal from "@/Windows/Terminal";
import Text from "@/Windows/Text";
import { profile } from "@/data/portfolio";

const page = () => (
  <>
    <main id="desktop">
      <div className="hero">
        <TextPressure text={profile.greeting} width weight={false} italic textColor="#ffffff" minFontSize={40} />
        <p className="sr-only">
          {profile.name}, {profile.role}. {profile.description}
        </p>
        <div aria-hidden>
          <TextType
            text={profile.taglines}
            typingSpeed={75}
            pauseDuration={1500}
            deletingSpeed={50}
            cursorCharacter="_"
            className="text-type--hero"
          />
        </div>
      </div>

      <Home />
    </main>

    <Terminal />
    <Safari />
    <ResumeWindow />
    <ResumeDAWindow />
    <Finder />
    <Text />
    <Imager />
    <Photos />
    <Contact />
  </>
);

export default page;
