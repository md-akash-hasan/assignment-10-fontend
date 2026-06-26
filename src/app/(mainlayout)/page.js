import BannerSlider from "@/components/Banner";
import WhyChooseUs from "@/components/ChoiceSection";

import Title from "@/components/dashbordcontent/Title";
import PopularDestinations from "@/components/PopularDestinations";
import TicketCart from "@/components/TicketCart";
import TravelSection from "@/components/TravelSection";
import NormalUserGetApi from "@/lib/NormalUserGetApi";

export default async function Home() {
  let res = await NormalUserGetApi(`/api/allticketss`);
  let adbatice = await NormalUserGetApi(`/api/allticketss/adbatice/ticket`);
  // console.log(res);
  return (
    <div>
      <BannerSlider />

      <div className="my-8 mx-10">
        <Title
          title="Our Ticket Section"
          description="Book Tickets Easily, Travel with Peace of Mind"
        />
      </div>
      <div className="md:grid-cols-2 lg:grid-cols-3 grid gap-5 mx-10 mb-8">
        {res.map((ticket) => (
          <TicketCart key={ticket._id} ticket={ticket} />
        ))}
      </div>
      {/* adbatice section */}
      <div className="my-8 mx-10 mt-20">
        <Title
          title="Explore. Book. Travel"
          description="Seamless ticket booking for your next grand adventure. Experience convenience like never before."
        />
      </div>
      <div className="md:grid-cols-2 lg:grid-cols-3 grid gap-5 mx-10 mb-8">
        {adbatice.map((ticket) => (
          <TicketCart key={ticket._id} ticket={ticket} />
        ))}
      </div>

      {/* choise section */}
      <div className="mx-10 mb-8">
        <WhyChooseUs />
      </div>
      <div className="mx-10 mb-8">
        <TravelSection />
      </div>
      <div className="mx-10 mb-8">
        <PopularDestinations />
      </div>
      {/* <ChoiceSection /> */}

      {/* Title = ({ title, description }) */}
      {/* <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
          <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              To get started, edit the page.js file.
            </h1>
            <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Looking for a starting point or more instructions? Head over to{" "}
              <a
                href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                className="font-medium text-zinc-950 dark:text-zinc-50"
              >
                Templates
              </a>{" "}
              or the{" "}
              <a
                href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                className="font-medium text-zinc-950 dark:text-zinc-50"
              >
                Learning
              </a>{" "}
              center.
            </p>
          </div>
          <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
            <a
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="dark:invert"
                src="/vercel.svg"
                alt="Vercel logomark"
                width={16}
                height={16}
              />
              Deploy Now
            </a>
            <a
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
          </div>
        </main>
      </div> */}
    </div>
  );
}
