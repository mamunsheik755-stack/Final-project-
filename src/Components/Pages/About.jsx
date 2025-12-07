import React from "react";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-10">

      {/* Breadcrumb */}
      <p className="text-gray-500 mb-4">Home / <span className="text-black">About</span></p>

      {/* Our Story */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            Launched in 2015, Exclusive is South Asia’s premier online shopping
            marketplace with an active customer base. Supporting millions of sellers
            and creating remarkable experiences for customers.
          </p>
        </div>

        <img
          src="/images/portrait-two-african-females-holding-shopping-bags-while-reacting-something-their-smartphone 1.png"
          alt="Shopping girls"
          className="rounded-xl"
        />
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <div className="p-5 border rounded-xl text-center">
          <p className="text-2xl font-bold">10.5k</p>
          <p className="text-gray-500">Sellers active on our site</p>
        </div>

        <div className="p-5 border rounded-xl text-center bg-red-500 text-white">
          <p className="text-2xl font-bold">33k</p>
          <p className="">Monthly Product Sale</p>
        </div>

        <div className="p-5 border rounded-xl text-center">
          <p className="text-2xl font-bold">45.5k</p>
          <p className="text-gray-500">Customer active on our site</p>
        </div>

        <div className="p-5 border rounded-xl text-center">
          <p className="text-2xl font-bold">25k</p>
          <p className="text-gray-500">Annual gross sale</p>
        </div>
      </section>

      {/* Team Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {[
          { name: "Tom Cruise", role: "Founder & Chairman", img: "/images/Frame 874.png" },
          { name: "Emma Watson", role: "Managing Director", img: "/images/Frame 875.png" },
          { name: "Will Smith", role: "Product Designer", img: "/images/Frame 876.png" },
        ].map((m, i) => (
          <div className="text-center border p-6 rounded-xl" key={i}>
            <img src={m.img} className="w-full rounded-xl mb-4" alt={m.name} />
            <h3 className="font-bold text-xl">{m.name}</h3>
            <p className="text-gray-500">{m.role}</p>
          </div>
        ))}
      </section>

    </div>
  );
};

export default About;
