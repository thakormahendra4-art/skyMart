import React from "react";
import {
  Package,
  Users,
  Star,
  Truck,
  Target,
  ShieldCheck,
  BadgePercent,
  HeartHandshake,
  Zap,
} from "lucide-react";
import {useNavigate} from "react-router";

const About = () => {

  const navigate = useNavigate()

  const stats = [
    { icon: Package, value: "20K+", label: "Products" },
    { icon: Users, value: "50K+", label: "Happy Customers" },
    { icon: Star, value: "4.9", label: "Avg. Rating" },
    { icon: Truck, value: "99%", label: "On-time Delivery" },
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: "Trust",
      desc: "Every product is verified for quality and authenticity before listing.",
    },
    {
      icon: Truck,
      title: "Speed",
      desc: "We obsess over delivery times so your orders arrive when promised.",
    },
    {
      icon: HeartHandshake,
      title: "Community",
      desc: "Built around real customer feedback, not just business metrics.",
    },
    {
      icon: Star,
      title: "Quality",
      desc: "We curate the best — no filler, no junk, just great products.",
    },
  ];

  const team = [
    {
      name: "Aryan Shah",
      role: "Founder & CEO",
      color: "bg-lime-400 text-black",
      letter: "A",
    },
    {
      name: "Priya Mehta",
      role: "Head of Product",
      color: "bg-blue-500",
      letter: "P",
    },
    {
      name: "Rohan Verma",
      role: "Lead Engineer",
      color: "bg-purple-500",
      letter: "R",
    },
    {
      name: "Sneha Kapoor",
      role: "Design Director",
      color: "bg-rose-500",
      letter: "S",
    },
  ];

  return (
    <div className="bg-midnight text-white min-h-screen">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-8 py-20 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-lime-400 flex items-center justify-center">
            <Zap className="text-black" size={28} strokeWidth={2.8} />
          </div>
        </div>

        <h1 className="text-5xl font-semibold mt-4 flex items-center justify-center gap-3">
          About
          <span className="text-lime-400">SkyMart</span>
        </h1>

        <p className="text-gray-400 max-w-xl mx-auto mt-6 text-lg leading-8">
          SkyMart is a next-generation e-commerce platform built to make online
          shopping fast, fair, and enjoyable—for everyone.
        </p>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-9">
        <div className="grid md:grid-cols-4 gap-6">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="border border-white rounded-3xl p-4 text-center hover:border-lime-400 transition"
              >
                <Icon size={24} className="mx-auto text-lime-400 mb-3" />

                <h2 className="text-2xl font-bold">{item.value}</h2>

                <p className="text-gray-400 mt-1 text-xs">{item.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Story */}
      <section className="max-w-5xl mx-auto px-5 py-15">
        <div className="border border-white rounded-[32px] p-10">
          <h2 className="text-3xl font-semibold mb-6">Our Story</h2>

          <p className="text-gray-500 leading-7 mb-2 text-sm">
            SkyMart started in 2022 as a small side project — two engineers
            tired of bloated, slow e-commerce experiences. We asked ourselves:
            what if shopping online was actually enjoyable?
          </p>

          <p className="text-gray-500 leading-7 mb-2 text-sm">
            Three years later, SkyMart serves over 50,000 customers across the
            country. We stock electronics, fashion, jewelry, and everyday
            essentials — all at prices that don't require a second mortgage.
          </p>

          <p className="text-gray-500 leading-7 text-sm">
            We're still the same team at heart: obsessed with speed,
            transparency, and making you feel good about every purchase you make
            here.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-8 pb-20">
        <h2 className="text-3xl font-bold text-center mb-8">
          What We Stand For
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {values.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className={`border rounded-3xl p-7 transition duration-300
          ${
            item.title === "Community"
              ? "border-lime-400/40"
              : "border-gray-700"
          }
          hover:border-lime-400`}
              >
                <div className="flex items-start gap-5">
                  <div className="w-11 h-11 rounded-xl bg-lime-400/10 flex items-center justify-center">
                    <Icon size={20} className="text-lime-400" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>

                    <p className="text-sm text-gray-400 leading-5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-8 pb-14">
        <h2 className="text-3xl font-bold text-center mb-12">Meet the Team</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="border border-white rounded-3xl p-4 text-center hover:border-lime-400 transition"
            >
              <div
                className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center text-xl font-bold ${member.color}`}
              >
                {member.letter}
              </div>

              <h3 className="text-md font-semibold mt-3">{member.name}</h3>

              <p className="text-sm text-gray-400 ">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-8 border border-[#323b0a] rounded-3xl h-55 mb-10 flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-semibold">Ready to shop?</h1>
        <p className="text-[#6c6c6c] text-sm">
          Explore thousands of products at unbeatable prices.
        </p>
        <button
        onClick={() => navigate("/home/shop")}
         className="bg-lime-400 text-black text-lg px-9 py-3 rounded-2xl font-semibold hover:bg-lime-300 transition">
          Browse Products →
        </button>
      </div>

      {/* Footer */}
      <footer className="pr-0 border-t w-full border-white py-8 text-center text-gray-500 bg-midnight flex flex-col gap-2">
        <h1 className="text-lime-500 text-xl">SkyMart</h1>
        <p className="text-xs text-gray-500 ">
          © 2025 SkyMart • Built with React + Redux + TanStack Query
        </p>
      </footer>
    </div>
  );
};

export default About;
