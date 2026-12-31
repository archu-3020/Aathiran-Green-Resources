import { useState } from "react";



function App() {

  /* =========================================================

     SOLAR / EB CALCULATOR

     ========================================================= */



  const [monthlyUnits, setMonthlyUnits] = useState(300);

  const [solarSize, setSolarSize] = useState(2);

  const [solarGeneration, setSolarGeneration] = useState(240);



  const [calculated, setCalculated] = useState(false);



  /*

    Indicative Tamil Nadu domestic electricity rates.



    Tamil Nadu domestic billing is generally bi-monthly.

    Therefore the calculator:

      1. Takes monthly consumption

      2. Estimates two-month consumption

      3. Applies the indicative slab

      4. Converts the result back to a monthly equivalent



    These are estimates only and do not represent an official

    TANGEDCO/TNPDCL bill.

  */



  const calculateBiMonthlyBill = (units) => {

    let remaining = units;

    let bill = 0;



    // 0 - 100 units

    if (remaining <= 100) {

      return 0;

    }



    remaining -= 100;



    // 101 - 200

    const slab2 = Math.min(remaining, 100);

    bill += slab2 * 2.35;

    remaining -= slab2;



    if (remaining <= 0) {

      return bill;

    }



    // 201 - 400

    const slab3 = Math.min(remaining, 200);

    bill += slab3 * 4.70;

    remaining -= slab3;



    if (remaining <= 0) {

      return bill;

    }



    // 401 - 500

    const slab4 = Math.min(remaining, 100);

    bill += slab4 * 6.30;

    remaining -= slab4;



    if (remaining <= 0) {

      return bill;

    }



    // 501 - 600

    const slab5 = Math.min(remaining, 100);

    bill += slab5 * 8.40;

    remaining -= slab5;



    if (remaining <= 0) {

      return bill;

    }



    // 601 - 800

    const slab6 = Math.min(remaining, 200);

    bill += slab6 * 9.45;

    remaining -= slab6;



    if (remaining <= 0) {

      return bill;

    }



    // 801 - 1000

    const slab7 = Math.min(remaining, 200);

    bill += slab7 * 10.50;

    remaining -= slab7;



    if (remaining <= 0) {

      return bill;

    }



    // Above 1000

    bill += remaining * 11.55;



    return bill;

  };



  const beforeSolarBiMonthly =

    calculateBiMonthlyBill(Number(monthlyUnits) * 2);



  const beforeSolarMonthly = beforeSolarBiMonthly / 2;



  const estimatedSolarUnits = Number(solarGeneration) || 0;



  const netMonthlyUnits = Math.max(

    Number(monthlyUnits) - estimatedSolarUnits,

    0

  );



  const afterSolarBiMonthly =

    calculateBiMonthlyBill(netMonthlyUnits * 2);



  const afterSolarMonthly = afterSolarBiMonthly / 2;



  const monthlySavings = Math.max(

    beforeSolarMonthly - afterSolarMonthly,

    0

  );



  const annualSavings = monthlySavings * 12;



const solarOffset =
  Number(monthlyUnits) > 0
    ? Math.min(
        (estimatedSolarUnits / Number(monthlyUnits)) * 100,
        100
      )
    : 0;


  /* =========================================================

     RENDER

     ========================================================= */



  return (

    <div className="min-h-screen bg-[#031f12] text-white">



      {/* =====================================================

          NAVBAR

          ===================================================== */}



      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#031f12]/90 backdrop-blur-xl border-b border-white/10">



        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">



          {/* LOGO / COMPANY NAME */}



          <a href="#home" className="leading-tight">



            <h1 className="text-xl md:text-2xl font-black tracking-wide">

              AATHIRAN

            </h1>



            <p className="text-xs tracking-[0.3em] text-lime-400">

              GREEN RESOURCES

            </p>



          </a>





          {/* DESKTOP NAVIGATION */}



          <div className="hidden lg:flex items-center gap-7 text-sm">



            <a

              href="#home"

              className="hover:text-lime-400 transition"

            >

              Home

            </a>



            <a

              href="#about"

              className="hover:text-lime-400 transition"

            >

              About

            </a>



            <a

              href="#services"

              className="hover:text-lime-400 transition"

            >

              Services

            </a>



            <a

              href="#calculator"

              className="hover:text-lime-400 transition"

            >

              Calculator

            </a>



            <a

              href="#projects"

              className="hover:text-lime-400 transition"

            >

              Projects

            </a>



            <a

              href="#contact"

              className="hover:text-lime-400 transition"

            >

              Contact

            </a>



          </div>





          {/* GET STARTED */}



          <a

            href="#contact"

            className="bg-lime-400 text-black px-5 py-3 rounded-full font-bold hover:bg-lime-300 transition"

          >

            Get Started

          </a>



        </div>



      </nav>





      {/* =====================================================

          HERO

          ===================================================== */}



      <section

        id="home"

        className="min-h-screen pt-32 pb-20 px-6 flex items-center"

      >



        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">





          {/* HERO TEXT */}



          <div>



            <p className="text-lime-400 font-bold tracking-[0.22em] text-sm mb-6">



              SUSTAINABILITY • INNOVATION • COMMUNITY



            </p>





            <h2 className="text-5xl md:text-7xl font-black leading-[1.05]">



              Powering a



              <span className="block text-lime-400">

                Greener Future.

              </span>



            </h2>





            <p className="mt-7 text-lg text-gray-300 leading-8 max-w-xl">



              Aathiran Green Resources provides renewable energy and

              sustainable energy solutions for houses, businesses,

              industries and communities.



            </p>





            <p className="mt-5 text-gray-400 leading-7 max-w-xl">



              We focus on cleaner energy, responsible resource use and

              innovative solutions that help customers move towards a

              more sustainable future.



            </p>





            <div className="mt-9 flex gap-4 flex-wrap">



              <a

                href="#services"

                className="bg-lime-400 text-black px-7 py-4 rounded-full font-bold hover:bg-lime-300 transition"

              >

                Explore Solutions

              </a>



              <a

                href="#calculator"

                className="border border-white/30 px-7 py-4 rounded-full font-semibold hover:border-lime-400 transition"

              >

                Calculate Savings

              </a>



            </div>



          </div>





          {/* HERO IMAGE */}



          <div className="relative">



            <div className="rounded-[2rem] overflow-hidden border border-lime-400/20 shadow-2xl">



              <video
                src="/aathiran-solar.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Aathiran Green Resources solar energy video"
                className="w-full h-[520px] object-cover"
              />



            </div>





            {/* IMAGE CARD */}



            <div className="absolute bottom-6 left-6 bg-black/75 backdrop-blur-lg rounded-2xl px-6 py-5 border border-white/10">



              <p className="text-lime-400 font-bold">

                CLEAN ENERGY

              </p>



              <p className="text-sm text-gray-300 mt-1">

                Building a sustainable tomorrow

              </p>



            </div>





            {/* SOLAR BADGE */}



            <div className="absolute top-6 right-6 bg-lime-400 text-black rounded-2xl px-5 py-4">



              <p className="font-black text-xl">

                SOLAR

              </p>



              <p className="text-xs font-semibold">

                POWER SOLUTIONS

              </p>



            </div>



          </div>



        </div>



      </section>





      {/* =====================================================

          COMPANY INTRODUCTION

          ===================================================== */}



      <section className="py-20 px-6 border-y border-white/10">



        <div className="max-w-7xl mx-auto">



          <div className="grid md:grid-cols-3 gap-6">



            <div className="bg-[#082b1a] rounded-3xl p-7 border border-white/10">



              <p className="text-lime-400 text-3xl font-black">

                HOUSES

              </p>



              <p className="text-gray-400 mt-3 leading-7">

                Renewable energy solutions designed to help homes adopt

                cleaner and more efficient energy.

              </p>



            </div>





            <div className="bg-[#082b1a] rounded-3xl p-7 border border-white/10">



              <p className="text-lime-400 text-3xl font-black">

                BUSINESSES

              </p>



              <p className="text-gray-400 mt-3 leading-7">

                Energy solutions for businesses looking to improve

                efficiency and reduce dependence on conventional power.

              </p>



            </div>





            <div className="bg-[#082b1a] rounded-3xl p-7 border border-white/10">



              <p className="text-lime-400 text-3xl font-black">

                INDUSTRIES

              </p>



              <p className="text-gray-400 mt-3 leading-7">

                Renewable-energy focused solutions for industrial and

                larger-scale energy requirements.

              </p>



            </div>



          </div>



        </div>



      </section>





      {/* =====================================================

          ABOUT

          ===================================================== */}



      <section

        id="about"

        className="py-24 px-6 bg-[#062b19]"

      >



        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">





          {/* IMAGE */}



          <div className="relative">



            <img

              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=90"

              alt="Renewable energy and green environment"

              className="rounded-3xl w-full h-[480px] object-cover"

            />



            <div className="absolute bottom-6 right-6 bg-black/75 backdrop-blur-lg rounded-2xl px-6 py-5">



              <p className="text-lime-400 font-black">

                GREEN FUTURE

              </p>



              <p className="text-sm text-gray-300 mt-1">

                Sustainability in action

              </p>



            </div>



          </div>





          {/* TEXT */}



          <div>



            <p className="text-lime-400 font-bold tracking-widest">

              ABOUT AATHIRAN

            </p>





            <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">



              Creating a cleaner and more sustainable future.



            </h2>





            <p className="mt-6 text-gray-300 leading-8">



              Aathiran Green Resources provides renewable energy and

              sustainable energy solutions for houses, businesses,

              industries and communities.



            </p>





            <p className="mt-5 text-gray-300 leading-8">



              We focus on helping customers adopt cleaner energy while

              improving energy efficiency and reducing dependence on

              conventional electricity.



            </p>





            <p className="mt-5 text-gray-400 leading-8">



              Our approach brings together renewable energy, modern

              technology, responsible resource management and

              community-focused development.



            </p>





            {/* THREE VALUES */}



            <div className="grid grid-cols-3 gap-4 mt-9">



              <div className="border border-white/10 rounded-2xl p-5 bg-black/10">



                <h3 className="text-lime-400 text-2xl font-black">

                  01

                </h3>



                <p className="text-sm mt-2">

                  Sustainability

                </p>



              </div>





              <div className="border border-white/10 rounded-2xl p-5 bg-black/10">



                <h3 className="text-lime-400 text-2xl font-black">

                  02

                </h3>



                <p className="text-sm mt-2">

                  Innovation

                </p>



              </div>





              <div className="border border-white/10 rounded-2xl p-5 bg-black/10">



                <h3 className="text-lime-400 text-2xl font-black">

                  03

                </h3>



                <p className="text-sm mt-2">

                  Community

                </p>



              </div>



            </div>



          </div>



        </div>



      </section>





      {/* =====================================================

          SERVICES

          ===================================================== */}



      <section

        id="services"

        className="py-24 px-6"

      >



        <div className="max-w-7xl mx-auto">





          <div className="text-center max-w-3xl mx-auto">



            <p className="text-lime-400 font-bold tracking-widest">

              OUR SERVICES

            </p>



            <h2 className="text-4xl md:text-5xl font-bold mt-4">

              Renewable Energy Solutions

            </h2>



            <p className="text-gray-400 mt-5 leading-7">



              Renewable energy solutions for homes, businesses,

              industries and communities, designed around modern

              energy needs.



            </p>



          </div>





          <div className="grid md:grid-cols-3 gap-7 mt-14">





            {/* SERVICE 1 */}



            <div className="group bg-[#082b1a] rounded-3xl overflow-hidden border border-white/10 hover:border-lime-400/40 transition">



              <div className="overflow-hidden">



                <img

                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=90"

                  alt="Solar energy panels"

                  className="h-60 w-full object-cover group-hover:scale-105 transition duration-500"

                />



              </div>



              <div className="p-7">



                <p className="text-lime-400 text-sm font-bold">

                  01

                </p>



                <h3 className="text-2xl font-bold mt-2">

                  Solar Energy

                </h3>



                <p className="text-gray-400 mt-4 leading-7">



                  Renewable solar energy solutions designed to support

                  cleaner electricity generation for homes, businesses

                  and other energy users.



                </p>



              </div>



            </div>





            {/* SERVICE 2 */}



            <div className="group bg-[#082b1a] rounded-3xl overflow-hidden border border-white/10 hover:border-lime-400/40 transition">



              <div className="overflow-hidden">



                <img

                  src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=90"

                  alt="Wind and renewable energy"

                  className="h-60 w-full object-cover group-hover:scale-105 transition duration-500"

                />



              </div>



              <div className="p-7">



                <p className="text-lime-400 text-sm font-bold">

                  02

                </p>



                <h3 className="text-2xl font-bold mt-2">

                  Renewable Resources

                </h3>



                <p className="text-gray-400 mt-4 leading-7">



                  Exploring responsible and sustainable approaches

                  to renewable energy and natural resources.



                </p>



              </div>



            </div>





            {/* SERVICE 3 */}



            <div className="group bg-[#082b1a] rounded-3xl overflow-hidden border border-white/10 hover:border-lime-400/40 transition">



              <div className="overflow-hidden">



                <img

                  src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=90"

                  alt="Sustainable infrastructure"

                  className="h-60 w-full object-cover group-hover:scale-105 transition duration-500"

                />



              </div>



              <div className="p-7">



                <p className="text-lime-400 text-sm font-bold">

                  03

                </p>



                <h3 className="text-2xl font-bold mt-2">

                  Sustainable Development

                </h3>



                <p className="text-gray-400 mt-4 leading-7">



                  Supporting sustainable infrastructure and

                  environmentally responsible development.



                </p>



              </div>



            </div>



          </div>





          {/* CUSTOMER TYPES */}



          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">



            <div className="border border-white/10 rounded-2xl p-6">



              <h3 className="font-bold text-lg">

                Residential

              </h3>



              <p className="text-gray-500 text-sm mt-2">

                Solar solutions for houses and homes.

              </p>



            </div>





            <div className="border border-white/10 rounded-2xl p-6">



              <h3 className="font-bold text-lg">

                Commercial

              </h3>



              <p className="text-gray-500 text-sm mt-2">

                Energy solutions for businesses.

              </p>



            </div>





            <div className="border border-white/10 rounded-2xl p-6">



              <h3 className="font-bold text-lg">

                Industrial

              </h3>



              <p className="text-gray-500 text-sm mt-2">

                Solutions for industrial energy requirements.

              </p>



            </div>





            <div className="border border-white/10 rounded-2xl p-6">



              <h3 className="font-bold text-lg">

                Communities

              </h3>



              <p className="text-gray-500 text-sm mt-2">

                Sustainability-focused community initiatives.

              </p>



            </div>



          </div>



        </div>



      </section>





      {/* =====================================================

          SOLAR CALCULATOR

          ===================================================== */}



      <section

        id="calculator"

        className="py-24 px-6 bg-[#062b19]"

      >



        <div className="max-w-7xl mx-auto">





          {/* HEADING */}



          <div className="text-center max-w-3xl mx-auto">



            <p className="text-lime-400 font-bold tracking-widest">

              SOLAR POWER CALCULATOR

            </p>



            <h2 className="text-4xl md:text-5xl font-bold mt-4">



              Calculate Your Solar & EB Savings



            </h2>



            <p className="text-gray-400 mt-5 leading-7">



              Enter your monthly electricity usage and proposed solar

              generation to get an indicative estimate of your Tamil Nadu

              electricity cost and potential solar savings.



            </p>



          </div>





          <div className="grid lg:grid-cols-2 gap-10 mt-14">





            {/* INPUT */}



            <div className="bg-[#082b1a] rounded-3xl p-8 border border-white/10">



              <h3 className="text-2xl font-bold mb-8">

                Your Electricity Usage

              </h3>





              {/* MONTHLY UNITS */}



              <label className="block text-sm text-gray-300 mb-2">

                Monthly Electricity Consumption

              </label>



              <div className="relative mb-6">



                <input

                  type="number"

                  min="1"

                  value={monthlyUnits}

                  onChange={(e) =>

                    setMonthlyUnits(Number(e.target.value))

                  }

                  className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 pr-20 outline-none focus:border-lime-400 text-white"

                />



                <span className="absolute right-5 top-4 text-gray-400">

                  Units

                </span>



              </div>





              {/* SOLAR SIZE */}



              <label className="block text-sm text-gray-300 mb-2">

                Solar System Size

              </label>



              <div className="relative mb-6">



                <input

                  type="number"

                  min="0"

                  step="0.1"

                  value={solarSize}

                  onChange={(e) =>

                    setSolarSize(Number(e.target.value))

                  }

                  className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 pr-16 outline-none focus:border-lime-400 text-white"

                />



                <span className="absolute right-5 top-4 text-gray-400">

                  kW

                </span>



              </div>





              {/* SOLAR GENERATION */}



              <label className="block text-sm text-gray-300 mb-2">

                Estimated Monthly Solar Generation

              </label>



              <div className="relative mb-3">



                <input

                  type="number"

                  min="0"

                  value={solarGeneration}

                  onChange={(e) =>

                    setSolarGeneration(Number(e.target.value))

                  }

                  className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 pr-20 outline-none focus:border-lime-400 text-white"

                />



                <span className="absolute right-5 top-4 text-gray-400">

                  Units

                </span>



              </div>





              <p className="text-xs text-gray-500 mb-7">



                Example: a 2 kW system has been set to an estimated

                240 units/month. Actual generation depends on location,

                sunlight, system design, orientation, weather and other

                factors.



              </p>





              {/* CALCULATE */}



              <button

                onClick={() => setCalculated(true)}

                className="w-full bg-lime-400 text-black py-4 rounded-xl font-bold hover:bg-lime-300 transition"

              >

                Calculate My Savings

              </button>



            </div>





            {/* RESULTS */}



            <div className="bg-[#082b1a] rounded-3xl p-8 border border-white/10">



              <h3 className="text-2xl font-bold mb-8">

                Estimated Results

              </h3>





              <div className="grid sm:grid-cols-2 gap-5">





                {/* BEFORE */}



                <div className="bg-black/20 rounded-2xl p-6">



                  <p className="text-gray-400 text-sm">

                    Estimated EB Before Solar

                  </p>



                  <p className="text-3xl font-bold mt-2">



                    {calculated

                      ? `₹${beforeSolarMonthly.toFixed(0)}`

                      : "₹0"}



                  </p>



                  <p className="text-xs text-gray-500 mt-2">

                    Monthly equivalent

                  </p>



                </div>





                {/* AFTER */}



                <div className="bg-black/20 rounded-2xl p-6">



                  <p className="text-gray-400 text-sm">

                    Estimated EB After Solar

                  </p>



                  <p className="text-3xl font-bold mt-2 text-lime-400">



                    {calculated

                      ? `₹${afterSolarMonthly.toFixed(0)}`

                      : "₹0"}



                  </p>



                  <p className="text-xs text-gray-500 mt-2">

                    Monthly equivalent

                  </p>



                </div>





                {/* SAVINGS */}



                <div className="bg-black/20 rounded-2xl p-6">



                  <p className="text-gray-400 text-sm">

                    Estimated Monthly Savings

                  </p>



                  <p className="text-3xl font-bold mt-2 text-lime-400">



                    {calculated

                      ? `₹${monthlySavings.toFixed(0)}`

                      : "₹0"}



                  </p>



                </div>





                {/* ANNUAL */}



                <div className="bg-black/20 rounded-2xl p-6">



                  <p className="text-gray-400 text-sm">

                    Estimated Annual Savings

                  </p>



                  <p className="text-3xl font-bold mt-2 text-lime-400">



                    {calculated

                      ? `₹${annualSavings.toFixed(0)}`

                      : "₹0"}



                  </p>



                </div>





              </div>





              {/* SOLAR OFFSET */}



              <div className="mt-6 bg-lime-400/10 border border-lime-400/20 rounded-2xl p-6">



                <div className="flex justify-between items-center">



                  <div>



                    <p className="text-sm text-gray-400">

                      Solar Offset

                    </p>



                    <p className="text-3xl font-black text-lime-400 mt-1">



                      {calculated

                        ? `${solarOffset.toFixed(0)}%`

                        : "0%"}



                    </p>



                  </div>





                  <div className="text-right">



                    <p className="text-sm text-gray-400">

                      Remaining Usage

                    </p>



                    <p className="text-xl font-bold mt-1">



                      {calculated

                        ? `${netMonthlyUnits.toFixed(0)} Units`

                        : "0 Units"}



                    </p>



                  </div>



                </div>





                {/* PROGRESS BAR */}



                <div className="mt-5 h-3 bg-black/30 rounded-full overflow-hidden">



                  <div

                    className="h-full bg-lime-400 transition-all duration-700"

                    style={{

                      width: `${calculated ? solarOffset : 0}%`,

                    }}

                  />



                </div>



              </div>





              {/* CALCULATOR NOTE */}



              <div className="mt-7 text-sm text-gray-500 leading-6">



                <p>

                  * This calculator provides an indicative estimate

                  based on electricity consumption and estimated solar

                  generation.

                </p>



                <p className="mt-2">



                  Tamil Nadu domestic electricity billing is generally

                  based on a two-month billing cycle. This calculator

                  displays a monthly equivalent for easier comparison.



                </p>



                <p className="mt-2">



                  Actual electricity bills can vary depending on the

                  applicable tariff category, subsidy, fixed charges,

                  taxes, meter arrangements and other applicable

                  adjustments.



                </p>



              </div>



            </div>



          </div>



        </div>



      </section>





      {/* =====================================================

          PROJECTS

          ===================================================== */}



      <section

        id="projects"

        className="py-24 px-6"

      >



        <div className="max-w-7xl mx-auto">





          <div className="text-center">



            <p className="text-lime-400 font-bold tracking-widest">

              PROJECTS & INITIATIVES

            </p>



            <h2 className="text-4xl md:text-5xl font-bold mt-4">

              Building for a Better Tomorrow

            </h2>



            <p className="text-gray-400 max-w-2xl mx-auto mt-5">

              Renewable energy and sustainability-focused initiatives

              supporting cleaner energy adoption.

            </p>



          </div>





          <div className="grid md:grid-cols-2 gap-7 mt-14">





            {/* PROJECT 1 */}



            <div className="relative rounded-3xl overflow-hidden h-[400px] group">



              <img

                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=90"

                alt="Solar energy installation"

                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"

              />



              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />



              <div className="absolute bottom-7 left-7 right-7">



                <p className="text-lime-400 text-sm font-bold">

                  RENEWABLE ENERGY

                </p>



                <h3 className="text-2xl font-bold mt-2">

                  Solar Energy Infrastructure

                </h3>



                <p className="text-gray-300 mt-2">

                  Renewable-energy focused development for cleaner

                  electricity generation.

                </p>



              </div>



            </div>





            {/* PROJECT 2 */}



            <div className="relative rounded-3xl overflow-hidden h-[400px] group">



              <img

                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=90"

                alt="Green sustainable environment"

                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"

              />



              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />



              <div className="absolute bottom-7 left-7 right-7">



                <p className="text-lime-400 text-sm font-bold">

                  SUSTAINABILITY

                </p>



                <h3 className="text-2xl font-bold mt-2">

                  Green Community Initiatives

                </h3>



                <p className="text-gray-300 mt-2">

                  Supporting sustainable development with community

                  and environmental responsibility at the centre.

                </p>



              </div>



            </div>



          </div>



        </div>



      </section>





      {/* =====================================================

          WHY CHOOSE US / ENERGY APPROACH

          ===================================================== */}



      <section className="py-24 px-6 bg-[#062b19]">



        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">





          <div>



            <p className="text-lime-400 font-bold tracking-widest">

              OUR APPROACH

            </p>



            <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">

              Energy solutions built around sustainability.

            </h2>



            <p className="text-gray-400 mt-6 leading-8">



              We believe the transition to cleaner energy requires

              practical solutions, responsible development and

              technology that can work for different types of customers.



            </p>





            <div className="mt-8 space-y-5">





              <div className="flex gap-4">



                <div className="w-10 h-10 rounded-full bg-lime-400 text-black flex items-center justify-center font-black">

                  1

                </div>



                <div>



                  <h3 className="font-bold text-lg">

                    Understand Energy Needs

                  </h3>



                  <p className="text-gray-500 mt-1">

                    Consider the customer's electricity requirements

                    and energy usage.

                  </p>



                </div>



              </div>





              <div className="flex gap-4">



                <div className="w-10 h-10 rounded-full bg-lime-400 text-black flex items-center justify-center font-black">

                  2

                </div>



                <div>



                  <h3 className="font-bold text-lg">

                    Explore Renewable Solutions

                  </h3>



                  <p className="text-gray-500 mt-1">

                    Identify suitable renewable-energy approaches.

                  </p>



                </div>



              </div>





              <div className="flex gap-4">



                <div className="w-10 h-10 rounded-full bg-lime-400 text-black flex items-center justify-center font-black">

                  3

                </div>



                <div>



                  <h3 className="font-bold text-lg">

                    Build a Sustainable Future

                  </h3>



                  <p className="text-gray-500 mt-1">

                    Support cleaner energy adoption and responsible

                    development.

                  </p>



                </div>



              </div>





            </div>



          </div>





          <div>



            <img

              src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=90"

              alt="Sustainable energy infrastructure"

              className="rounded-3xl w-full h-[500px] object-cover"

            />



          </div>



        </div>



      </section>





      {/* =====================================================

          CONTACT

          ===================================================== */}



      <section

        id="contact"

        className="py-24 px-6"

      >



        <div className="max-w-7xl mx-auto">





          <div className="grid lg:grid-cols-2 gap-14">





            {/* CONTACT DETAILS */}



            <div>



              <p className="text-lime-400 font-bold tracking-widest">

                CONTACT US

              </p>





              <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">



                Let's build a greener future.



              </h2>





              <p className="text-gray-400 mt-6 leading-8 max-w-xl">



                Get in touch with Aathiran Green Resources for

                enquiries, business opportunities, renewable-energy

                requirements and customer support.



              </p>





              <div className="mt-10 space-y-5">





                {/* BUSINESS */}



                <div className="border border-white/10 bg-[#082b1a] rounded-2xl p-6 hover:border-lime-400/40 transition">



                  <p className="text-lime-400 font-bold text-sm tracking-wider">

                    BUSINESS DEVELOPER

                  </p>



                  <a

                    href="tel:9384003661"

                    className="text-xl mt-2 block hover:text-lime-400 transition"

                  >

                    9384003661

                  </a>



                </div>





                {/* CUSTOMER */}



                <div className="border border-white/10 bg-[#082b1a] rounded-2xl p-6 hover:border-lime-400/40 transition">



                  <p className="text-lime-400 font-bold text-sm tracking-wider">

                    CUSTOMER RELATIONSHIP

                  </p>



                  <a

                    href="tel:9384003662"

                    className="text-xl mt-2 block hover:text-lime-400 transition"

                  >

                    9384003662

                  </a>



                </div>





                {/* FINANCIAL */}



                <div className="border border-white/10 bg-[#082b1a] rounded-2xl p-6 hover:border-lime-400/40 transition">



                  <p className="text-lime-400 font-bold text-sm tracking-wider">

                    FINANCIAL ADMINISTRATOR

                  </p>



                  <a

                    href="tel:9384003663"

                    className="text-xl mt-2 block hover:text-lime-400 transition"

                  >

                    9384003663

                  </a>



                </div>





              </div>



            </div>





            {/* CONTACT FORM */}



            <form

              onSubmit={(e) => e.preventDefault()}

              className="bg-[#082b1a] rounded-3xl p-8 border border-white/10"

            >



              <h3 className="text-2xl font-bold mb-7">

                Send an Enquiry

              </h3>





              <input

                type="text"

                placeholder="Your Name"

                className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 mb-4 outline-none focus:border-lime-400"

              />





              <input

                type="email"

                placeholder="Email Address"

                className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 mb-4 outline-none focus:border-lime-400"

              />





              <input

                type="tel"

                placeholder="Phone Number"

                className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 mb-4 outline-none focus:border-lime-400"

              />





              <select

                className="w-full bg-[#061e13] border border-white/10 rounded-xl px-5 py-4 mb-4 outline-none focus:border-lime-400 text-gray-300"

              >



                <option value="">

                  What are you interested in?

                </option>



                <option>

                  Residential Solar

                </option>



                <option>

                  Business Solar

                </option>



                <option>

                  Industrial Solar

                </option>



                <option>

                  Renewable Energy

                </option>



                <option>

                  Other Enquiry

                </option>



              </select>





              <textarea

                rows="6"

                placeholder="Tell us how we can help..."

                className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 mb-5 outline-none focus:border-lime-400"

              />





              <button

                type="submit"

                className="w-full bg-lime-400 text-black py-4 rounded-xl font-bold hover:bg-lime-300 transition"

              >

                Send Enquiry

              </button>



            </form>



          </div>



        </div>



      </section>





      {/* =====================================================

          FOOTER

          ===================================================== */}



      <footer className="border-t border-white/10 bg-black/20">



        <div className="max-w-7xl mx-auto px-6 py-12">





          <div className="grid md:grid-cols-3 gap-10">





            {/* BRAND */}



            <div>



              <h2 className="text-2xl font-black">

                AATHIRAN

              </h2>



              <p className="text-lime-400 tracking-[0.25em] text-xs mt-1">

                GREEN RESOURCES

              </p>



              <p className="text-gray-500 mt-5 text-sm leading-6">

                Sustainability • Innovation • Community

              </p>



            </div>





            {/* LINKS */}



            <div>



              <h3 className="font-bold mb-4">

                Quick Links

              </h3>



              <div className="space-y-3 text-sm text-gray-400">



                <a

                  href="#home"

                  className="block hover:text-lime-400"

                >

                  Home

                </a>



                <a

                  href="#about"

                  className="block hover:text-lime-400"

                >

                  About

                </a>



                <a

                  href="#services"

                  className="block hover:text-lime-400"

                >

                  Services

                </a>



                <a

                  href="#calculator"

                  className="block hover:text-lime-400"

                >

                  Solar Calculator

                </a>



                <a

                  href="#projects"

                  className="block hover:text-lime-400"

                >

                  Projects

                </a>



                <a

                  href="#contact"

                  className="block hover:text-lime-400"

                >

                  Contact

                </a>



              </div>



            </div>





            {/* CONTACT */}



            <div>



              <h3 className="font-bold mb-4">

                Contact

              </h3>



              <div className="space-y-3 text-sm text-gray-400">



                <a

                  href="tel:9384003661"

                  className="block hover:text-lime-400"

                >

                  Business Developer: 9384003661

                </a>



                <a

                  href="tel:9384003662"

                  className="block hover:text-lime-400"

                >

                  Customer Relationship: 9384003662

                </a>



                <a

                  href="tel:9384003663"

                  className="block hover:text-lime-400"

                >

                  Financial Administrator: 9384003663

                </a>



              </div>



            </div>





          </div>





          {/* COPYRIGHT */}



          <div className="border-t border-white/10 mt-10 pt-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between gap-3">



            <p>

              © {new Date().getFullYear()} Aathiran Green Resources.

              All rights reserved.

            </p>



            <p>

              Sustainability • Innovation • Community

            </p>



          </div>



        </div>



      </footer>



    </div>

  );

}



export default App;