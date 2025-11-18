import Button from "@/components/Button";
import Heading from "@/components/Heading";
import List from "@/components/List";
import Image from "next/image";
import Link from "next/link";

const platform_list = [
  "Procedure",
  "Processors",
  "Buyers",
  "Service Providers",
];

const AI_powering_list = ["Mapping", "Matching", "Valuing", "Verifying"];

const platform_icon = [
  {
    icon: "/platform_icon_1.png",
    text: "AI-driven  matchmaking & discovery",
  },
  {
    icon: "/platform_icon_2.png",
    text: "A digital community platform for collaboration",
  },
  {
    icon: "/platform_icon_3.png",
    text: "Advanced trade technology and marketplace",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero section */}
      <div className="bg-[url('/hero.png')] bg-no-repeat bg-cover h-full flex flex-col items-center gap-6 md:gap-10 tracking-wider">
        <div className="pt-48 flex flex-col gap-3">
          <h1 className="text-white text-3xl flex justify-center md:text-6xl lg:text-7xl">
            Connecting Networks.
          </h1>
          <h1 className="text-white text-3xl flex justify-center md:text-6xl lg:text-7xl">
            Unlocking Markets.
          </h1>
        </div>
        <div className="text-white flex justify-center text-sm md:text-2xl ">
          <span>Empowering Food & Ag Operations.</span>
        </div>
        <div className="text-white w-2/3 flex items-center justify-center mx-auto text-center text-xs md:text-md md:w-2/3 lg:w-1/2">
          <span>
            Through AI-powered matchmaking, we connect producers, processors,
            and buyers—advancing regenerative & bioregional markets while
            sustaining agricultural livelihoods.
          </span>
        </div>
        <Button text="Learn More" color="black" className="px-8 py-3 dark:text-black dark:bg-white" />

        <div className="mt-16 pb-12 md:pb-24 flex flex-col gap-12 md:gap-20 md:mt-36">
          <div className="flex flex-col gap-4">
            <span className="text-white flex items-center justify-center text-4xl md:text-6xl ">
              The Ryzosphere
            </span>
            <div className="text-white flex items-center justify-center text-sm text-center md:text-md tracking-widest">
              Intelligent matchmaking for the food and ag system.
            </div>
          </div>
          <Image
            src="/signal.png"
            width={0}
            height={0}
            alt="signal"
            sizes="100vw"
            className="w-[80%] md:w-full h-auto mx-auto"
          />
        </div>
      </div>

      {/* Platform section */}
      <div className="px-8 bg-[var(--off-white)] pt-8 md:px-20 md:pt-16 lg:pt-30 lg:px-40 dark:bg-black">
        <div className="flex flex-col pb-20 gap-8 md:gap-12 lg:gap-20 ">
          <Heading
            heading="How our platform works"
            subheading="The Ryzosphere connects you with the right partners and streamlines trade through powerful, easy-to-use tools."
          />

          <List items={platform_list} />

          <div className=" h-104 rounded-4xl overflow-hidden grid grid-cols-1 grid-rows-2 lg:grid lg:grid-cols-2 lg:grid-rows-1">
            <div className="bg-red-300">
              <Image
                src="/platform-banner.png"
                alt=""
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-full"
              />
            </div>
            <div className="bg-[var(--dark-brown)] flex items-center justify-center">
              <div className="p-8 flex flex-col gap-4 justify-center text-white md:gap-8 md:text-xs">
                <h2 className="font-medium text-xl text-center md:text-left lg:text-2xl">Procedure</h2>
                <span className="text-sm lg:text-md">
                  If you grow crops, raise livestock, or harvest raw materials,
                  The Ryzosphere connects you with trusted processors and buyers
                  through smart matchmaking—giving you easy tools to access
                  premium markets and build strong, local supply chains.
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 grid-rows-3 md:gap-16 md:grid md:grid-cols-3 md:grid-rows-1">
            {platform_icon.map((item, index) => (
              <div
                key={item.icon}
                className="flex flex-col items-center gap-4 md:items-start"
              >
                <div className="w-32 h-24 flex items-center justify-center md:justify-start">
                  <Image
                    src={item.icon}
                    alt=""
                    width={80}
                    height={80}
                    className="flex items-center justify-center"
                  />
                </div>
                <span className="lg:text-md md:text-xs dark:text-white">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Waitlist Section */}
      <div className="relative">
        <Image
          src="/waitlist.png"
          alt=""
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto"
        />
        <div className="absolute inset-0 flex items-center justify-center md:gap-12 md:pl-20">
          <div className="h-80 w-full md:w-1/2 flex flex-col items-center justify-center gap-4 lg:gap-8 text-white md:items-start md:gap-6">
            <h1 className="text-sm text-center w-7/8 md:text-left md:text-3xl lg:text-5xl">
              Individuals, get on the pre-launch waitlist!
            </h1>
            <span className="text-sm text-center md:text-left md:text-sm md:w-full lg:w-2/3 lg:text-md">
              Groups, request a private demo for your
              community/organization/company!
            </span>
            <Button
              text="Sign Up"
              color="white"
              className="!text-black w-fit px-8 text-xs md:text-lg"
            />
          </div>
          <div className="flex items-center justify-center h-full md:w-1/2 ">
            <Image
              src="/corn.png"
              alt=""
              width={0}
              height={0}
              sizes="100vw"
              className="w-auto h-full hidden md:block"
            />
          </div>
        </div>
      </div>

      {/* AI Powering section */}
      <div className="px-8 pt-8 bg-[var(--off-white)] md:px-20 md:pt-16 lg:px-40 dark:bg-black">
        <div className="flex flex-col gap-6 pb-4 md:gap-20 md:pb-12">
          <Heading
            heading="AI Powering the Ryzosphere"
            subheading="Farmer would thrive if they could navigate the complexity of a regenerative supply chain. "
          />

          <List items={AI_powering_list} />

          <div className="flex items-center justify-center">
            <Image
              src="/AI_powering.png"
              alt=""
              width={0}
              height={0}
              sizes="100vw"
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Individual, Business and Org Profiles */}
      <div className="pt-10 px-8 bg-[var(--off-white)] md:px-20 lg:px-40 dark:bg-black">
        <div className="flex flex-col gap-6 pb-8 md:gap-20 md:pb-20">
          <Heading
            heading="Individual, Business, & Org Profiles"
            subheading="Welcome to your network! 
            Let's connect you with the right people who already value what you're doing."
          />
          <div className="grid grid-cols-3 grid-rows-2 gap-4">
            <div>
              <Image
                src="/business_1.png"
                alt=""
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-auto"
              />
            </div>
            <div className="col-span-2">
              <Image
                src="/business_2.png"
                alt=""
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-auto"
              />
            </div>
            <div className="col-span-2">
              <Image
                src="/business_3.png"
                alt=""
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-auto"
              />
            </div>
            <div>
              <Image
                src="/business_4.png"
                alt=""
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative bg-[url('/waitlist.png')] h-140 w-full bg-cover md:h-132 lg:h-140">
        <div className="relative py-10 flex flex-col items-center justify-center gap-8 px-8 md:flex-row md:px-20 lg:px-40">
          <div className="text-white flex flex-col gap-6 justify-center md:w-2/3 md:h-80">
            <h1 className="text-xl text-center md:text-left md:text-2xl md:w-full lg:text-4xl ">
              We are ready to power your community, Business,or organization!
            </h1>
            <span className="text-sm text-center text-gray-300 md:text-left md:w-7/8 lg:w-2/3">
              Give your community a place in The Ryzosphere! We provide
              community hubs with optional user-type selection. Streamline your
              group’s work and collaborate on projects just for your community.
            </span>
          </div>
          <div className="flex items-center justify-end md:h-80 md:w-1/3">
            <Button
              text="Request a private demo"
              color="white"
              className="text-black! flex justify-center items-center px-12 md:text-xs md:px-8"
            />
          </div>
        </div>
        <div className="absolute bottom-0 w-full bg-black/60 min-h-50 flex flex-col gap-4 items-center justify-start px-8 md:flex-row md:px-20 md:h-32 lg:h-40 lg:px-40">
          <div className=" flex flex-col items-center gap-2 pt-4 md:h-30 md:gap-4 md:w-1/2 md:items-start lg:gap-6">
            <h1 className="text-white md:text-md">Don't miss what's next.</h1>

            <div className="relative">
              <input
                type="text"
                placeholder="name@email.com"
                className="outline-none rounded-full px-4 py-2 border border-gray-400 placeholder-gray-400 text-xs w-full md:w-1/2 lg:w-full"
              />
              <Button
                text="Subscribe"
                color="white"
                className="text-black! w-fit px-6 absolute top-1/2 -translate-y-1/2 -right-10 text-xs md:px-3 md:right-24 lg:-right-5"
              />
            </div>
          </div>
          <div className="pb-4 flex flex-col lg:gap-6 items-center justify-center md:h-30 md:gap-4 md:w-1/2 md:items-end lg:pb-0">
            <h1 className="text-white text-light md:text-xl lg:text-3xl">
              contact@theryzosphere.io
            </h1>
            <div className="divide-x divide-gray-400 flex  text-gray-400 text-[8px] lg:text-[10px]">
              <Link href="/" className="px-2">
                Privacy Policy
              </Link>
              <Link href="/" className="px-2">
                Terms of Use
              </Link>
              <Link href="/" className="px-2">
                Cookie Preferences
              </Link>
              <Link href="/" className="pl-2">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
