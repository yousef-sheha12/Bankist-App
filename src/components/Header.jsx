import hero from "/img/hero.png";
export default function Header() {
  return (
    <section className="hero w-full min-h-screen pt-16 sm:pt-15 lg:pt-22 bg-gray-50">
      <div className="hero-content w-full flex-col gap-6 sm:gap-8 lg:gap-10 lg:flex-row max-w-full px-4 sm:px-6">
        <div className="animate__animated animate__fadeInLeft">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
            When <span className="highlight ">banking</span> meets <br />
            <span className="highlight ">minimalist</span>
          </h1>

          <p className="py-4 sm:py-6 text-lg sm:text-xl lg:text-2xl">
            A simpler banking experience for a simpler life.
          </p>

          <a
            href="#features"
            className="text-lg sm:text-xl lg:text-2xl link text-[#5ec576]"
          >
            Learn more ↓
          </a>
        </div>

        <img
          src={hero}
          className="max-w-xs sm:max-w-sm animate__animated animate__fadeInRight"
        />
      </div>
    </section>
  );
}
