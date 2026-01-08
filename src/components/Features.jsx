import digital from "/img/digital.jpg";
import grow from "/img/grow.jpg";
import card from "/img/card.jpg";
export default function Features() {
  return (
    <section
      id="features"
      className="p-16 w-full sm:p-20 lg:p-24 xl:p-32 bg-gray-50"
    >
      <div className="ml-4 sm:ml-8 lg:ml-12 xl:ml-16 mb-12 sm:mb-16 lg:mb-20 w-full max-w-4xl">
        <h2 className="uppercase text-[#5ec576] text-lg sm:text-xl lg:text-2xl font-semibold">
          Features
        </h2>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mt-2">
          Everything you need in a modern bank and more
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="card bg-white shadow-xl animate__animated animate__fadeInUp">
          <figure>
            <img src={digital} className="w-full h-auto" />
          </figure>
          <div className="card-body p-4 sm:p-6">
            <h2 className="card-title text-gray-900 text-lg sm:text-xl">
              100% Digital Bank
            </h2>
            <p className="text-sm sm:text-base">
              Manage your finances anytime, anywhere with a seamless, branchless
              experience.
            </p>
          </div>
        </div>

        <div className="card bg-white shadow-xl animate__animated animate__fadeInUp">
          <figure>
            <img src={grow} className="w-full h-auto" />
          </figure>
          <div className="card-body p-4 sm:p-6">
            <h2 className="card-title text-gray-900 text-lg sm:text-xl">
              Grow Your Money
            </h2>
            <p className="text-sm sm:text-base">
              Benefit from high-yield interest rates and automated tools to
              build your wealth effortlessly.
            </p>
          </div>
        </div>
        <div className="card bg-white shadow-xl animate__animated animate__fadeInUp">
          <figure>
            <img src={card} className="w-full h-auto" />
          </figure>
          <div className="card-body p-4 sm:p-6">
            <h2 className="card-title text-gray-900 text-lg sm:text-xl">
              Free Depit Card Included
            </h2>
            <p className="text-sm sm:text-base">
              Get your stylish card with zero issuance fees and worldwide
              acceptance at your fingertips.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
