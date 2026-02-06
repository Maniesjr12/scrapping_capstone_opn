"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";

export default function ValentinePage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Auto-play audio when component mounts
    if (audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.log("Auto-play prevented:", error);
      });
    }

    // Countdown timer - set your target date here
    const targetDate = new Date("2026-02-14T00:00:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleYesClick = () => {
    // Pink confetti animation
    const duration = 3000;
    const end = Date.now() + duration;

    const colors = ["#FFB6C1", "#FFC0CB", "#FF69B4", "#FF1493", "#C71585"];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

    // You can add additional actions here (e.g., show a message, redirect, etc.)
    setTimeout(() => {
      alert("Yay! I knew you would say yes! ❤️");
    }, 500);
  };

  const scrollToStory = () => {
    const journeySection = document.getElementById("journey");
    if (journeySection) {
      journeySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-peach-100 to-white">
      {/* Audio element - hidden */}
      <audio ref={audioRef} loop>
        <source src="/your-audio-file.mp3" type="audio/mpeg" />
      </audio>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-sm z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 text-rose-400">
            <span>❤️</span>
            <span className="font-medium">For You</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-gray-600">
            <a href="#journey" className="hover:text-rose-400 transition">
              Our Journey
            </a>
            <a href="#memories" className="hover:text-rose-400 transition">
              Memories
            </a>
            <a href="#music" className="hover:text-rose-400 transition">
              Music
            </a>
            <a href="#question" className="hover:text-rose-400 transition">
              The Question
            </a>
          </div>
          <button className="bg-rose-400 text-white px-6 py-2 rounded-full text-sm hover:bg-rose-500 transition">
            Our Love
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hero-image.jpg" // Replace with your hero image
            alt="Hero background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-serif mb-4">
            Hey Baby, I made something for you.
          </h1>
          <button
            onClick={scrollToStory}
            className="mt-8 text-white/90 hover:text-white transition cursor-pointer"
          >
            Scroll down to see our story
          </button>
        </div>
      </section>

      {/* Our Journey Section */}
      <section id="journey" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif text-center mb-16 text-gray-800">
            Our Journey
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-rose-200"></div>

            {/* Timeline items */}
            <div className="space-y-12">
              {/* The Day We Met */}
              <div className="relative flex items-center justify-end pr-8">
                <div className="w-5/12 text-right">
                  <h3 className="text-xl font-semibold text-rose-400 mb-2">
                    Our First Kiss
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    December 12, 2024
                  </p>
                  <p className="text-gray-600">
                    The moment I realized your lips were even better than your
                    stories.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">❤️</span>
                </div>
              </div>

              {/* Our First Date */}
              <div className="relative flex items-center justify-start pl-8">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-pink-300 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">💕</span>
                </div>
                <div className="w-5/12 text-left ml-auto">
                  <h3 className="text-xl font-semibold text-rose-400 mb-2">
                    Our First Date
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    November 23, 2024
                  </p>
                  <p className="text-gray-600">
                    Remeber It was only us in the resturant and you were scared
                    it was going to rain but i did my thing.
                  </p>
                </div>
              </div>

              {/* When I Knew */}
              <div className="relative flex items-center justify-end pr-8">
                <div className="w-5/12 text-right">
                  <h3 className="text-xl font-semibold text-rose-400 mb-2">
                    Our First Year Together
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    November 07, 2025
                  </p>
                  <p className="text-gray-600">
                    It was all our everyday fights, love, fun, moments of
                    silence, sharing dreams, playing games, looking for your
                    trouble, and showing up for each other... all collapsing
                    into a day to reflect and celebrate how far we've come and
                    also look forward to forever.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">✨</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why I Love You Section */}
      <section
        id="memories"
        className="py-20 px-6 bg-gradient-to-b from-white to-peach-50"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif text-center mb-4 text-gray-800">
            Why I Love You
          </h2>
          <p className="text-center text-gray-600 mb-16">
            Just a few of the million reasons why you're my favorite person
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition">
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/memory-1.png" // Replace with your image
                  alt="Your infectious smile"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-center font-handwriting text-lg text-gray-700">
                Your infectious smile
              </p>
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition">
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/memory-2.png" // Replace with your image
                  alt="How you hold my hand"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-center font-handwriting text-lg text-gray-700">
                Your pretty hands
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition">
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/memory-3.png" // Replace with your image
                  alt="Our shared adventures"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-center font-handwriting text-lg text-gray-700">
                Our shared adventures
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition">
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/memory-4.png" // Replace with your image
                  alt="The quiet moments"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-center font-handwriting text-lg text-gray-700">
                Your Beautiful Eyes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Music Section */}
      <section id="music" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-full shadow-lg p-6 inline-flex items-center gap-4">
            <div className="w-16 h-16 bg-peach-200 rounded-full flex items-center justify-center">
              <span className="text-3xl">🎵</span>
            </div>
            <div className="text-left">
              <p className="text-rose-400 font-semibold">Our Song</p>
              <p className="text-gray-600 text-sm">A romantic album</p>
            </div>
            <button className="ml-8 w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center text-white hover:bg-rose-500 transition">
              ▶
            </button>
          </div>
        </div>
      </section>

      {/* The Question Section */}
      <section id="question" className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-rose-300 to-rose-400 rounded-3xl shadow-2xl p-12 text-center text-white">
            <h2 className="text-5xl font-serif mb-6">
              Will you be my Valentine?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              You're the person I want to walk through life with
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={handleYesClick}
                className="bg-white text-rose-400 px-8 py-3 rounded-full font-semibold hover:bg-rose-50 transition transform hover:scale-105"
              >
                Yes!
              </button>
              <button
                onClick={handleYesClick}
                className="bg-rose-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-rose-600 transition transform hover:scale-105"
              >
                Yes, but in Pink!
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Timer */}
      <section className="py-20 px-6 bg-gradient-to-b from-peach-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-600 mb-8 uppercase text-sm tracking-wider">
            Countdown to Valentine's Day
          </p>
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-rose-400">
                {String(timeLeft.days).padStart(3, "0")}
              </div>
              <div className="text-gray-600 text-sm mt-2">DAYS</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-rose-400">
                {String(timeLeft.hours).padStart(2, "0")}
              </div>
              <div className="text-gray-600 text-sm mt-2">HOURS</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-rose-400">
                {String(timeLeft.minutes).padStart(2, "0")}
              </div>
              <div className="text-gray-600 text-sm mt-2">MINUTES</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-rose-400">
                {String(timeLeft.seconds).padStart(2, "0")}
              </div>
              <div className="text-gray-600 text-sm mt-2">SECONDS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center bg-white">
        <p className="text-rose-400 font-serif text-2xl mb-2">Made with Love</p>
        <p className="text-gray-500 text-sm">© 2026 ❤️ </p>
      </footer>
    </div>
  );
}
